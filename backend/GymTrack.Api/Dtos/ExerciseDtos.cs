using System.ComponentModel.DataAnnotations;
using GymTrack.Api.Entities;

namespace GymTrack.Api.Dtos;

public record ExerciseDto : Resource
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public string? Description { get; init; }
    public MuscleGroup MuscleGroup { get; init; }
}

public record CreateExerciseDto
{
    [Required, MaxLength(100)]
    public string Name { get; init; } = string.Empty;
    [MaxLength(1000)]
    public string? Description { get; init; }
    [Required, EnumDataType(typeof(MuscleGroup))]
    public MuscleGroup? MuscleGroup { get; init; }
}

public record UpdateExerciseDto : CreateExerciseDto;
