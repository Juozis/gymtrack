using GymTrack.Api.Dtos;

namespace GymTrack.Api.Services;

public interface IAuthService
{
    Task<UserDto> RegisterAsync(RegisterDto dto);
    Task<AuthResult> LoginAsync(LoginDto dto);
    Task<AuthResult> RefreshAsync(string rawRefreshToken);
    Task LogoutAsync(string rawRefreshToken);
    Task<UserDto> GetUserAsync(int userId);
}

public record AuthResult(AccessTokenDto AccessToken, GeneratedRefreshToken RefreshToken);
