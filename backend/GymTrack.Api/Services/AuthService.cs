using GymTrack.Api.Auth;
using GymTrack.Api.Data;
using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;
using GymTrack.Api.Exceptions;
using Mapster;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace GymTrack.Api.Services;

public class AuthService(
    GymTrackDbContext db,
    ITokenService tokenService,
    IPasswordHasher<User> passwordHasher,
    IOptions<JwtOptions> jwtOptions) : IAuthService
{
    private const string InvalidCredentials = "Invalid email or password.";
    private const string InvalidRefreshToken = "The refresh token is invalid or expired.";

    public async Task<UserDto> RegisterAsync(RegisterDto dto)
    {
        var email = NormalizeEmail(dto.Email);

        if (await db.Users.AnyAsync(u => u.Email == email))
            throw new ConflictException("An account with this email already exists.");

        var user = new User { Email = email, DisplayName = dto.DisplayName.Trim(), Role = UserRole.User };
        user.PasswordHash = passwordHasher.HashPassword(user, dto.Password);

        db.Users.Add(user);
        await db.SaveChangesAsync();

        return user.Adapt<UserDto>();
    }

    public async Task<AuthResult> LoginAsync(LoginDto dto)
    {
        var email = NormalizeEmail(dto.Email);
        var user = await db.Users.SingleOrDefaultAsync(u => u.Email == email);

        if (user is null)
            throw new UnauthorizedException(InvalidCredentials);

        var result = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password);
        if (result == PasswordVerificationResult.Failed)
            throw new UnauthorizedException(InvalidCredentials);

        if (result == PasswordVerificationResult.SuccessRehashNeeded)
            user.PasswordHash = passwordHasher.HashPassword(user, dto.Password);

        var sessionExpiresAt = DateTime.UtcNow.AddDays(jwtOptions.Value.SessionLifetimeDays);
        return await IssueTokensAsync(user, Guid.NewGuid(), sessionExpiresAt);
    }

    public async Task<AuthResult> RefreshAsync(string rawRefreshToken)
    {
        var now = DateTime.UtcNow;
        var tokenHash = tokenService.HashToken(rawRefreshToken);

        var token = await db.RefreshTokens
            .Include(t => t.User)
            .SingleOrDefaultAsync(t => t.TokenHash == tokenHash)
            ?? throw new UnauthorizedException(InvalidRefreshToken);

        if (token.RevokedAt is not null || token.ExpiresAt <= now)
            throw new UnauthorizedException(InvalidRefreshToken);

        if (token.UsedAt is not null)
        {
            await RevokeFamilyAsync(token.FamilyId, now);
            throw new UnauthorizedException(InvalidRefreshToken);
        }

        var marked = await db.RefreshTokens
            .Where(t => t.Id == token.Id && t.UsedAt == null && t.RevokedAt == null)
            .ExecuteUpdateAsync(s => s.SetProperty(t => t.UsedAt, now));

        if (marked == 0)
        {
            await RevokeFamilyAsync(token.FamilyId, now);
            throw new UnauthorizedException(InvalidRefreshToken);
        }

        return await IssueTokensAsync(token.User, token.FamilyId, token.SessionExpiresAt);
    }

    public async Task LogoutAsync(string rawRefreshToken)
    {
        var tokenHash = tokenService.HashToken(rawRefreshToken);

        var familyId = await db.RefreshTokens
            .Where(t => t.TokenHash == tokenHash)
            .Select(t => (Guid?)t.FamilyId)
            .SingleOrDefaultAsync();

        if (familyId is not null)
            await RevokeFamilyAsync(familyId.Value, DateTime.UtcNow);
    }

    public async Task<UserDto> GetUserAsync(int userId)
    {
        return await db.Users
            .Where(u => u.Id == userId)
            .ProjectToType<UserDto>()
            .SingleOrDefaultAsync()
            ?? throw new UnauthorizedException("The user of this token no longer exists.");
    }

    private async Task<AuthResult> IssueTokensAsync(User user, Guid familyId, DateTime sessionExpiresAt)
    {
        var refreshToken = tokenService.CreateRefreshToken(sessionExpiresAt);

        db.RefreshTokens.Add(new RefreshToken
        {
            UserId = user.Id,
            TokenHash = refreshToken.TokenHash,
            FamilyId = familyId,
            ExpiresAt = refreshToken.ExpiresAt,
            SessionExpiresAt = sessionExpiresAt
        });
        await db.SaveChangesAsync();

        var accessToken = new AccessTokenDto
        {
            AccessToken = tokenService.CreateAccessToken(user),
            ExpiresIn = jwtOptions.Value.AccessTokenMinutes * 60
        };

        return new AuthResult(accessToken, refreshToken);
    }

    private Task RevokeFamilyAsync(Guid familyId, DateTime now) =>
        db.RefreshTokens
            .Where(t => t.FamilyId == familyId && t.RevokedAt == null)
            .ExecuteUpdateAsync(s => s.SetProperty(t => t.RevokedAt, now));

    private static string NormalizeEmail(string email) => email.Trim().ToLowerInvariant();
}
