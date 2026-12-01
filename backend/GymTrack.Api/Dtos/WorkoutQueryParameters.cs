using System.ComponentModel.DataAnnotations;

namespace GymTrack.Api.Dtos;

public record WorkoutQueryParameters : IValidatableObject
{
    public DateOnly? From { get; init; }
    public DateOnly? To { get; init; }

    [Range(1, int.MaxValue)]
    public int Page { get; init; } = 1;

    [Range(1, 50)]
    public int PageSize { get; init; } = 10;

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (From is not null && To is not null && From > To)
            yield return new ValidationResult("'from' must be earlier than or equal to 'to'.", ["from"]);
    }
}