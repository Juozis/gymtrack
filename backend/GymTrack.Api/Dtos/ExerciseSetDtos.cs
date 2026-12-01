using System.ComponentModel.DataAnnotations;

namespace GymTrack.Api.Dtos;

public record ExerciseSetDto : Resource
{
    public int Id { get; init; }
    public int WorkoutExerciseId { get; init; }
    public int SetNumber { get; init; }
    public decimal WeightKg { get; init; }
    public int Reps { get; init; }
}

public record CreateExerciseSetDto
{
    [Required, Range(1, 20)]
    public int? SetNumber { get; init; }
    [Required, Range(0.0, 1000.0)]
    public decimal? WeightKg { get; init; }
    [Required, Range(1, 100)]
    public int? Reps { get; init; }
}

public record UpdateExerciseSetDto : CreateExerciseSetDto;
