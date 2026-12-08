using GymTrack.Api.Entities;

namespace GymTrack.Api.Services;

public interface ITokenService
{
    string CreateAccessToken(User user);
    GeneratedRefreshToken CreateRefreshToken(DateTime sessionExpiresAt);
    string HashToken(string rawToken);
}

public record GeneratedRefreshToken(string RawToken, string TokenHash, DateTime ExpiresAt);
