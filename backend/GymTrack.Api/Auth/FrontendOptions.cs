using System.ComponentModel.DataAnnotations;

namespace GymTrack.Api.Auth;

public class FrontendOptions
{
    public const string SectionName = "Frontend";

    [Required, MinLength(1)]
    public string[] AllowedOrigins { get; set; } = [];

    public bool IsAllowedOrigin(string origin) =>
        AllowedOrigins.Any(allowed => string.Equals(allowed.TrimEnd('/'), origin, StringComparison.OrdinalIgnoreCase));
}
