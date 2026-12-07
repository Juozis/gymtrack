using System.Security.Claims;

namespace GymTrack.Api.Auth;

public static class AuthClaims
{
    public const string UserId = "sub";
    public const string Role = "role";
    public const string TokenId = "jti";

    public static int GetUserId(this ClaimsPrincipal principal)
    {
        var value = principal.FindFirstValue(UserId)
            ?? throw new InvalidOperationException("The request has no authenticated user.");

        return int.Parse(value);
    }
}
