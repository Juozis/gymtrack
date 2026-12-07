using System.Buffers.Text;
using System.Security.Cryptography;
using System.Text;
using GymTrack.Api.Auth;
using GymTrack.Api.Entities;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

namespace GymTrack.Api.Services;

public class TokenService(IOptions<JwtOptions> options) : ITokenService
{
    private readonly JwtOptions _jwt = options.Value;

    public string CreateAccessToken(User user)
    {
        var now = DateTime.UtcNow;

        var descriptor = new SecurityTokenDescriptor
        {
            Issuer = _jwt.Issuer,
            Audience = _jwt.Audience,
            IssuedAt = now,
            NotBefore = now,
            Expires = now.AddMinutes(_jwt.AccessTokenMinutes),
            Claims = new Dictionary<string, object>
            {
                [AuthClaims.UserId] = user.Id.ToString(),
                [AuthClaims.Role] = user.Role.ToString(),
                [AuthClaims.TokenId] = Guid.NewGuid().ToString()
            },
            SigningCredentials = new SigningCredentials(_jwt.CreateSigningKey(), SecurityAlgorithms.HmacSha256)
        };

        return new JsonWebTokenHandler().CreateToken(descriptor);
    }

    public GeneratedRefreshToken CreateRefreshToken()
    {
        var rawToken = Base64Url.EncodeToString(RandomNumberGenerator.GetBytes(64));

        return new GeneratedRefreshToken(
            rawToken,
            HashToken(rawToken),
            DateTime.UtcNow.AddDays(_jwt.RefreshTokenDays));
    }

    public string HashToken(string rawToken) =>
        Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(rawToken)));
}
