using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Infrastructure;
using Microsoft.AspNetCore.Mvc.ModelBinding;

namespace GymTrack.Api.Validation;

public static class ValidationResponseFactory
{
    public static IActionResult Create(ActionContext context)
    {
        var httpContext = context.HttpContext;
        var malformedKeys = context.ModelState.Keys.Where(IsMalformedBodyKey).ToList();

        int status;
        ModelStateDictionary errors;

        if (malformedKeys.Count > 0)
        {
            status = StatusCodes.Status400BadRequest;
            errors = new ModelStateDictionary();

            foreach (var key in malformedKeys)
            {
                if (key.StartsWith("$."))
                    errors.AddModelError(key[2..], "The value has an invalid format or type.");
                else if (!errors.ContainsKey("body"))
                    errors.AddModelError("body", "The request body is missing or is not valid JSON.");
            }
        }
        else
        {
            status = HttpMethods.IsGet(httpContext.Request.Method)
                ? StatusCodes.Status400BadRequest
                : StatusCodes.Status422UnprocessableEntity;
            errors = context.ModelState;
        }

        var problemDetailsFactory = httpContext.RequestServices.GetRequiredService<ProblemDetailsFactory>();
        var problem = problemDetailsFactory.CreateValidationProblemDetails(httpContext, errors, statusCode: status);

        return new JsonResult(problem)
        {
            StatusCode = status,
            ContentType = "application/problem+json"
        };
    }

    private static bool IsMalformedBodyKey(string key) =>
        key.Length == 0 || key == "$" || key.StartsWith("$.");
}