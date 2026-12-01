using System.ComponentModel.DataAnnotations;

namespace GymTrack.Api.Dtos;

public record WorkoutDto : Resource
{
    public int Id { get; init; }
    public DateOnly Date { get; init; }
    public int DurationMinutes { get; init; }
    public string Title { get; init; } = string.Empty;
    public string? Description { get; init; }
}

public record CreateWorkoutDto
{
    [Required]
    public DateOnly? Date { get; init; }
    [Required, Range(1, 600)]
    public int? DurationMinutes { get; init; }
    [Required, MaxLength(100)]
    public string Title { get; init; } = string.Empty;
    [MaxLength(1000)]
    public string? Description { get; init; }
}

public record UpdateWorkoutDto : CreateWorkoutDto;
