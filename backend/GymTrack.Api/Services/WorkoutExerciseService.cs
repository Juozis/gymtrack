using GymTrack.Api.Data;
using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;
using GymTrack.Api.Exceptions;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace GymTrack.Api.Services;

public class WorkoutExerciseService(GymTrackDbContext db) : IWorkoutExerciseService
{
    public async Task<List<WorkoutExerciseDto>> GetAllAsync(int workoutId)
    {
        await EnsureWorkoutExistsAsync(workoutId);

        return await db.WorkoutExercises
            .AsNoTracking()
            .Where(we => we.WorkoutId == workoutId)
            .OrderBy(we => we.ExerciseNumber)
            .ProjectToType<WorkoutExerciseDto>()
            .ToListAsync();
    }

    public async Task<WorkoutExerciseDto> GetByIdAsync(int workoutId, int id)
    {
        await EnsureWorkoutExistsAsync(workoutId);

        return await db.WorkoutExercises
            .AsNoTracking()
            .Where(we => we.Id == id && we.WorkoutId == workoutId)
            .ProjectToType<WorkoutExerciseDto>()
            .FirstOrDefaultAsync()
            ?? throw new NotFoundException($"Workout exercise with id {id} was not found in workout with id {workoutId}.");
    }

    public async Task<WorkoutExerciseDto> CreateAsync(int workoutId, CreateWorkoutExerciseDto dto)
    {
        await EnsureWorkoutExistsAsync(workoutId);

        if (!await db.Exercises.AnyAsync(e => e.Id == dto.ExerciseId))
            throw new UnprocessableException("exerciseId", $"Exercise with id {dto.ExerciseId} does not exist.");

        if (await db.WorkoutExercises.AnyAsync(we => we.WorkoutId == workoutId && we.ExerciseNumber == dto.ExerciseNumber))
            throw new ConflictException($"Workout {workoutId} already has an exercise with number {dto.ExerciseNumber}.");

        var workoutExercise = dto.Adapt<WorkoutExercise>();
        workoutExercise.WorkoutId = workoutId;

        db.WorkoutExercises.Add(workoutExercise);
        await db.SaveChangesAsync();

        return await GetByIdAsync(workoutId, workoutExercise.Id);
    }

    public async Task<WorkoutExerciseDto> UpdateAsync(int workoutId, int id, UpdateWorkoutExerciseDto dto)
    {
        await EnsureWorkoutExistsAsync(workoutId);

        var workoutExercise = await db.WorkoutExercises
            .FirstOrDefaultAsync(we => we.Id == id && we.WorkoutId == workoutId)
            ?? throw new NotFoundException($"Workout exercise with id {id} was not found in workout with id {workoutId}.");

        if (await db.WorkoutExercises.AnyAsync(we => we.WorkoutId == workoutId && we.ExerciseNumber == dto.ExerciseNumber && we.Id != id))
            throw new ConflictException($"Workout {workoutId} already has an exercise with number {dto.ExerciseNumber}.");

        dto.Adapt(workoutExercise);
        await db.SaveChangesAsync();

        return await GetByIdAsync(workoutId, id);
    }

    public async Task DeleteAsync(int workoutId, int id)
    {
        await EnsureWorkoutExistsAsync(workoutId);

        var workoutExercise = await db.WorkoutExercises
            .FirstOrDefaultAsync(we => we.Id == id && we.WorkoutId == workoutId)
            ?? throw new NotFoundException($"Workout exercise with id {id} was not found in workout with id {workoutId}.");

        db.WorkoutExercises.Remove(workoutExercise);
        await db.SaveChangesAsync();
    }

    private async Task EnsureWorkoutExistsAsync(int workoutId)
    {
        if (!await db.Workouts.AnyAsync(w => w.Id == workoutId))
            throw new NotFoundException($"Workout with id {workoutId} was not found.");
    }
}