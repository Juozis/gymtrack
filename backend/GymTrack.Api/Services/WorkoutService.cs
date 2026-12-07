using GymTrack.Api.Data;
using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;
using GymTrack.Api.Exceptions;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace GymTrack.Api.Services;

public class WorkoutService(GymTrackDbContext db) : IWorkoutService
{
    public async Task<PagedResponse<WorkoutDto>> GetAllAsync(int userId, WorkoutQueryParameters parameters)
    {
        var query = db.Workouts.AsNoTracking().Where(w => w.UserId == userId);

        if (parameters.From is not null)
            query = query.Where(w => w.Date >= parameters.From);

        if (parameters.To is not null)
            query = query.Where(w => w.Date <= parameters.To);

        var totalCount = await query.CountAsync();

        var items = await query
            .OrderByDescending(w => w.Date)
            .ThenByDescending(w => w.Id)
            .Skip((parameters.Page - 1) * parameters.PageSize)
            .Take(parameters.PageSize)
            .ProjectToType<WorkoutDto>()
            .ToListAsync();

        return new PagedResponse<WorkoutDto>
        {
            Items = items,
            Page = parameters.Page,
            PageSize = parameters.PageSize,
            TotalCount = totalCount
        };
    }

    public async Task<WorkoutDto> GetByIdAsync(int userId, int id)
    {
        var workout = await db.Workouts
            .AsNoTracking()
            .FirstOrDefaultAsync(w => w.Id == id && w.UserId == userId)
            ?? throw WorkoutNotFound(id);

        return workout.Adapt<WorkoutDto>();
    }

    public async Task<WorkoutDto> CreateAsync(int userId, CreateWorkoutDto dto)
    {
        var workout = dto.Adapt<Workout>();
        workout.UserId = userId;

        db.Workouts.Add(workout);
        await db.SaveChangesAsync();

        return workout.Adapt<WorkoutDto>();
    }

    public async Task<WorkoutDto> UpdateAsync(int userId, int id, UpdateWorkoutDto dto)
    {
        var workout = await db.Workouts
            .FirstOrDefaultAsync(w => w.Id == id && w.UserId == userId)
            ?? throw WorkoutNotFound(id);

        dto.Adapt(workout);
        await db.SaveChangesAsync();

        return workout.Adapt<WorkoutDto>();
    }

    public async Task DeleteAsync(int userId, int id)
    {
        var workout = await db.Workouts
            .FirstOrDefaultAsync(w => w.Id == id && w.UserId == userId)
            ?? throw WorkoutNotFound(id);

        db.Workouts.Remove(workout);
        await db.SaveChangesAsync();
    }

    private static NotFoundException WorkoutNotFound(int id) => new($"Workout with id {id} was not found.");
}
