using GymTrack.Api.Dtos;

namespace GymTrack.Api.Services;

public interface IWorkoutService
{
    Task<PagedResponse<WorkoutDto>> GetAllAsync(int userId, WorkoutQueryParameters parameters);
    Task<WorkoutDto> GetByIdAsync(int userId, int id);
    Task<WorkoutDto> CreateAsync(int userId, CreateWorkoutDto dto);
    Task<WorkoutDto> UpdateAsync(int userId, int id, UpdateWorkoutDto dto);
    Task DeleteAsync(int userId, int id);
}
