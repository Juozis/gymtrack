using GymTrack.Api.Data;
using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;
using GymTrack.Api.Exceptions;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace GymTrack.Api.Services;

public class ExerciseSetService(GymTrackDbContext db) : IExerciseSetService
{
    public async Task<List<ExerciseSetDto>> GetAllAsync(int userId, int workoutId, int workoutExerciseId)
    {
        await EnsureOwnWorkoutExerciseAsync(userId, workoutId, workoutExerciseId);

        return await db.ExerciseSets
            .AsNoTracking()
            .Where(s => s.WorkoutExerciseId == workoutExerciseId)
            .OrderBy(s => s.SetNumber)
            .ProjectToType<ExerciseSetDto>()
            .ToListAsync();
    }

    public async Task<ExerciseSetDto> GetByIdAsync(int userId, int workoutId, int workoutExerciseId, int id)
    {
        await EnsureOwnWorkoutExerciseAsync(userId, workoutId, workoutExerciseId);

        var set = await db.ExerciseSets
            .AsNoTracking()
            .FirstOrDefaultAsync(s => s.Id == id && s.WorkoutExerciseId == workoutExerciseId)
            ?? throw SetNotFound(id, workoutExerciseId);

        return set.Adapt<ExerciseSetDto>();
    }

    public async Task<ExerciseSetDto> CreateAsync(int userId, int workoutId, int workoutExerciseId, CreateExerciseSetDto dto)
    {
        await EnsureOwnWorkoutExerciseAsync(userId, workoutId, workoutExerciseId);

        if (await db.ExerciseSets.AnyAsync(s =>
                s.WorkoutExerciseId == workoutExerciseId && s.SetNumber == dto.SetNumber))
            throw SetNumberConflict(dto.SetNumber, workoutExerciseId);

        var set = dto.Adapt<ExerciseSet>();
        set.WorkoutExerciseId = workoutExerciseId;

        db.ExerciseSets.Add(set);
        await db.SaveChangesAsync();

        return set.Adapt<ExerciseSetDto>();
    }

    public async Task<ExerciseSetDto> UpdateAsync(int userId, int workoutId, int workoutExerciseId, int id, UpdateExerciseSetDto dto)
    {
        await EnsureOwnWorkoutExerciseAsync(userId, workoutId, workoutExerciseId);

        var set = await db.ExerciseSets
            .FirstOrDefaultAsync(s => s.Id == id && s.WorkoutExerciseId == workoutExerciseId)
            ?? throw SetNotFound(id, workoutExerciseId);

        if (await db.ExerciseSets.AnyAsync(s =>
                s.WorkoutExerciseId == workoutExerciseId && s.SetNumber == dto.SetNumber && s.Id != id))
            throw SetNumberConflict(dto.SetNumber, workoutExerciseId);

        dto.Adapt(set);
        await db.SaveChangesAsync();

        return set.Adapt<ExerciseSetDto>();
    }

    public async Task DeleteAsync(int userId, int workoutId, int workoutExerciseId, int id)
    {
        await EnsureOwnWorkoutExerciseAsync(userId, workoutId, workoutExerciseId);

        var set = await db.ExerciseSets
            .FirstOrDefaultAsync(s => s.Id == id && s.WorkoutExerciseId == workoutExerciseId)
            ?? throw SetNotFound(id, workoutExerciseId);

        db.ExerciseSets.Remove(set);
        await db.SaveChangesAsync();
    }

    private async Task EnsureOwnWorkoutExerciseAsync(int userId, int workoutId, int workoutExerciseId)
    {
        if (!await db.Workouts.AnyAsync(w => w.Id == workoutId && w.UserId == userId))
            throw new NotFoundException($"Workout with id {workoutId} was not found.");

        if (!await db.WorkoutExercises.AnyAsync(we => we.Id == workoutExerciseId && we.WorkoutId == workoutId))
            throw new NotFoundException(
                $"Workout exercise with id {workoutExerciseId} was not found in workout with id {workoutId}.");
    }

    private static NotFoundException SetNotFound(int id, int workoutExerciseId) =>
        new($"Set with id {id} was not found in workout exercise with id {workoutExerciseId}.");

    private static ConflictException SetNumberConflict(int? setNumber, int workoutExerciseId) =>
        new($"Workout exercise with id {workoutExerciseId} already has a set with number {setNumber}.");
}