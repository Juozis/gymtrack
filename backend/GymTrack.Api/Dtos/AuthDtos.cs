using System.ComponentModel.DataAnnotations;
using GymTrack.Api.Entities;

namespace GymTrack.Api.Dtos;

public record RegisterDto
{
    [Required, EmailAddress, MaxLength(254)]
    public string Email { get; init; } = string.Empty;
    [Required, MaxLength(50)]
    public string DisplayName { get; init; } = string.Empty;
    [Required, MinLength(8), MaxLength(128)]
    public string Password { get; init; } = string.Empty;
}

public record LoginDto
{
    [Required, MaxLength(254)]
    public string Email { get; init; } = string.Empty;
    [Required, MaxLength(128)]
    public string Password { get; init; } = string.Empty;
}

public record UserDto
{
    public int Id { get; init; }
    public string Email { get; init; } = string.Empty;
    public string DisplayName { get; init; } = string.Empty;
    public UserRole Role { get; init; }
}

public record AccessTokenDto
{
    public string AccessToken { get; init; } = string.Empty;
    public string TokenType { get; init; } = "Bearer";
    public int ExpiresIn { get; init; }
}
