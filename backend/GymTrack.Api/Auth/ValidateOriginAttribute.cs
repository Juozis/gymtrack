using GymTrack.Api.Exceptions;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.Extensions.Options;

namespace GymTrack.Api.Auth;

[AttributeUsage(AttributeTargets.Method)]
public class ValidateOriginAttribute : ActionFilterAttribute
{
    public override void OnActionExecuting(ActionExecutingContext context)
    {
        var origin = context.HttpContext.Request.Headers.Origin.ToString();
        if (string.IsNullOrEmpty(origin))
            return;

        var frontend = context.HttpContext.RequestServices.GetRequiredService<IOptions<FrontendOptions>>().Value;
        if (!frontend.IsAllowedOrigin(origin))
            throw new ForbiddenException("Requests from this origin are not allowed.");
    }
}
