using System.ComponentModel.DataAnnotations;

namespace GymTrack.Api.Dtos;

public record WorkoutExerciseDto : Resource
{
    public int Id { get; init; }
    public int WorkoutId { get; init; }
    public int ExerciseId { get; init; }
    public string ExerciseName { get; init; } = string.Empty;
    public int ExerciseNumber { get; init; }
    public string? Notes { get; init; }
}

public record CreateWorkoutExerciseDto
{
    [Required]
    public int? ExerciseId { get; init; }
    [Required, Range(1, 50)]
    public int? ExerciseNumber { get; init; }
    [MaxLength(500)]
    public string? Notes { get; init; }
}

public record UpdateWorkoutExerciseDto
{
    [Required, Range(1, 50)]
    public int? ExerciseNumber { get; init; }
    [MaxLength(500)]
    public string? Notes { get; init; }
}