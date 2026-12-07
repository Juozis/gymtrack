using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;

namespace GymTrack.Api.Services;

public interface IExerciseService
{
    Task<List<ExerciseDto>> GetAllAsync(MuscleGroup? muscleGroup);
    Task<ExerciseDto> GetByIdAsync(int id);
    Task<ExerciseDto> CreateAsync(CreateExerciseDto dto);
    Task<ExerciseDto> UpdateAsync(int id, UpdateExerciseDto dto);
    Task DeleteAsync(int id);
    Task<ExerciseProgressDto> GetProgressAsync(int userId, int id, ExerciseProgressQueryParameters parameters);
}