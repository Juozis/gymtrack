using GymTrack.Api.Data;
using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;
using GymTrack.Api.Exceptions;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace GymTrack.Api.Services;

public class WorkoutExerciseService(GymTrackDbContext db) : IWorkoutExerciseService
{
    public async Task<List<WorkoutExerciseDto>> GetAllAsync(int userId, int workoutId)
    {
        await EnsureOwnWorkoutAsync(userId, workoutId);

        return await db.WorkoutExercises
            .AsNoTracking()
            .Where(we => we.WorkoutId == workoutId)
            .OrderBy(we => we.ExerciseNumber)
            .ProjectToType<WorkoutExerciseDto>()
            .ToListAsync();
    }

    public async Task<WorkoutExerciseDto> GetByIdAsync(int userId, int workoutId, int id)
    {
        await EnsureOwnWorkoutAsync(userId, workoutId);

        return await FindAsync(workoutId, id);
    }

    public async Task<WorkoutExerciseDto> CreateAsync(int userId, int workoutId, CreateWorkoutExerciseDto dto)
    {
        await EnsureOwnWorkoutAsync(userId, workoutId);

        if (!await db.Exercises.AnyAsync(e => e.Id == dto.ExerciseId))
            throw new UnprocessableException("exerciseId", $"Exercise with id {dto.ExerciseId} does not exist.");

        if (await db.WorkoutExercises.AnyAsync(we => we.WorkoutId == workoutId && we.ExerciseNumber == dto.ExerciseNumber))
            throw new ConflictException($"Workout {workoutId} already has an exercise with number {dto.ExerciseNumber}.");

        var workoutExercise = dto.Adapt<WorkoutExercise>();
        workoutExercise.WorkoutId = workoutId;

        db.WorkoutExercises.Add(workoutExercise);
        await db.SaveChangesAsync();

        return await FindAsync(workoutId, workoutExercise.Id);
    }

    public async Task<WorkoutExerciseDto> UpdateAsync(int userId, int workoutId, int id, UpdateWorkoutExerciseDto dto)
    {
        await EnsureOwnWorkoutAsync(userId, workoutId);

        var workoutExercise = await db.WorkoutExercises
            .FirstOrDefaultAsync(we => we.Id == id && we.WorkoutId == workoutId)
            ?? throw WorkoutExerciseNotFound(workoutId, id);

        if (await db.WorkoutExercises.AnyAsync(we => we.WorkoutId == workoutId && we.ExerciseNumber == dto.ExerciseNumber && we.Id != id))
            throw new ConflictException($"Workout {workoutId} already has an exercise with number {dto.ExerciseNumber}.");

        dto.Adapt(workoutExercise);
        await db.SaveChangesAsync();

        return await FindAsync(workoutId, id);
    }

    public async Task DeleteAsync(int userId, int workoutId, int id)
    {
        await EnsureOwnWorkoutAsync(userId, workoutId);

        var workoutExercise = await db.WorkoutExercises
            .FirstOrDefaultAsync(we => we.Id == id && we.WorkoutId == workoutId)
            ?? throw WorkoutExerciseNotFound(workoutId, id);

        db.WorkoutExercises.Remove(workoutExercise);
        await db.SaveChangesAsync();
    }

    private async Task<WorkoutExerciseDto> FindAsync(int workoutId, int id) =>
        await db.WorkoutExercises
            .AsNoTracking()
            .Where(we => we.Id == id && we.WorkoutId == workoutId)
            .ProjectToType<WorkoutExerciseDto>()
            .FirstOrDefaultAsync()
        ?? throw WorkoutExerciseNotFound(workoutId, id);

    private async Task EnsureOwnWorkoutAsync(int userId, int workoutId)
    {
        if (!await db.Workouts.AnyAsync(w => w.Id == workoutId && w.UserId == userId))
            throw new NotFoundException($"Workout with id {workoutId} was not found.");
    }

    private static NotFoundException WorkoutExerciseNotFound(int workoutId, int id) =>
        new($"Workout exercise with id {id} was not found in workout with id {workoutId}.");
}
