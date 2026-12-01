using System.ComponentModel.DataAnnotations;
using GymTrack.Api.Entities;
using Microsoft.AspNetCore.Mvc;

namespace GymTrack.Api.Dtos;

public record ExerciseProgressDto
{
    public int ExerciseId { get; init; }
    public string ExerciseName { get; init; } = string.Empty;
    public MuscleGroup MuscleGroup { get; init; }
    public decimal? PersonalBestKg { get; init; }
    public int TotalWorkouts { get; init; }
    public IReadOnlyList<ProgressEntryDto> Entries { get; init; } = [];
}

public record ProgressEntryDto
{
    public int WorkoutId { get; init; }
    public DateOnly Date { get; init; }
    public decimal MaxWeightKg { get; init; }
    public int TotalReps { get; init; }
    public decimal VolumeKg { get; init; }
}

public record ExerciseProgressQueryParameters : IValidatableObject
{
    [FromQuery(Name = "from")]
    public DateOnly? From { get; init; }

    [FromQuery(Name = "to")]
    public DateOnly? To { get; init; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (From is not null && To is not null && From > To)
            yield return new ValidationResult("'from' must be earlier than or equal to 'to'.", ["from"]);
    }
}
