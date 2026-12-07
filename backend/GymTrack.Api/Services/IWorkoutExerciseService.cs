using GymTrack.Api.Dtos;

namespace GymTrack.Api.Services;

public interface IWorkoutExerciseService
{
    Task<List<WorkoutExerciseDto>> GetAllAsync(int userId, int workoutId);
    Task<WorkoutExerciseDto> GetByIdAsync(int userId, int workoutId, int id);
    Task<WorkoutExerciseDto> CreateAsync(int userId, int workoutId, CreateWorkoutExerciseDto dto);
    Task<WorkoutExerciseDto> UpdateAsync(int userId, int workoutId, int id, UpdateWorkoutExerciseDto dto);
    Task DeleteAsync(int userId, int workoutId, int id);
}
