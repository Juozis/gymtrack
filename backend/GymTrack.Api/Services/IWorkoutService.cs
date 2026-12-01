using GymTrack.Api.Dtos;

namespace GymTrack.Api.Services;

public interface IWorkoutService
{
    Task<PagedResponse<WorkoutDto>> GetAllAsync(WorkoutQueryParameters parameters);
    Task<WorkoutDto> GetByIdAsync(int id);
    Task<WorkoutDto> CreateAsync(CreateWorkoutDto dto);
    Task<WorkoutDto> UpdateAsync(int id, UpdateWorkoutDto dto);
    Task DeleteAsync(int id);
}