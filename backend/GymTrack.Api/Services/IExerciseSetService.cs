using GymTrack.Api.Dtos;

namespace GymTrack.Api.Services;

public interface IExerciseSetService
{
    Task<List<ExerciseSetDto>> GetAllAsync(int workoutId, int workoutExerciseId);
    Task<ExerciseSetDto> GetByIdAsync(int workoutId, int workoutExerciseId, int id);
    Task<ExerciseSetDto> CreateAsync(int workoutId, int workoutExerciseId, CreateExerciseSetDto dto);
    Task<ExerciseSetDto> UpdateAsync(int workoutId, int workoutExerciseId, int id, UpdateExerciseSetDto dto);
    Task DeleteAsync(int workoutId, int workoutExerciseId, int id);
}
