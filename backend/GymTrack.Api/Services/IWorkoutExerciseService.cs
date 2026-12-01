using GymTrack.Api.Dtos;

namespace GymTrack.Api.Services;

public interface IWorkoutExerciseService
{
    Task<List<WorkoutExerciseDto>> GetAllAsync(int workoutId);
    Task<WorkoutExerciseDto> GetByIdAsync(int workoutId, int id);
    Task<WorkoutExerciseDto> CreateAsync(int workoutId, CreateWorkoutExerciseDto dto);
    Task<WorkoutExerciseDto> UpdateAsync(int workoutId, int id, UpdateWorkoutExerciseDto dto);
    Task DeleteAsync(int workoutId, int id);
    
}