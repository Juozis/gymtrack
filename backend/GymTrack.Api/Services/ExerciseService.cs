using GymTrack.Api.Data;
using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;
using GymTrack.Api.Exceptions;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace GymTrack.Api.Services;

public class ExerciseService(GymTrackDbContext db) : IExerciseService
{
    public async Task<List<ExerciseDto>> GetAllAsync(MuscleGroup? muscleGroup)
    {
        var query = db.Exercises.AsNoTracking();

        if (muscleGroup is not null)
            query = query.Where(e => e.MuscleGroup == muscleGroup);

        return await query
            .OrderBy(e => e.Name)
            .ProjectToType<ExerciseDto>()
            .ToListAsync();
    }

    public async Task<ExerciseDto> GetByIdAsync(int id)
    {
        var exercise = await db.Exercises
            .AsNoTracking()
            .FirstOrDefaultAsync(e => e.Id == id)
            ?? throw new NotFoundException($"Exercise with id {id} was not found.");
        
        return exercise.Adapt<ExerciseDto>();
    }

    public async Task<ExerciseDto> CreateAsync(CreateExerciseDto dto)
    {
        if (await db.Exercises.AnyAsync(e => e.Name == dto.Name))
            throw new ConflictException($"Exercise with name '{dto.Name}' already exists.");
        
        var exercise = dto.Adapt<Exercise>();
        db.Exercises.Add(exercise);
        await db.SaveChangesAsync();

        return exercise.Adapt<ExerciseDto>();
    }

    public async Task<ExerciseDto> UpdateAsync(int id, UpdateExerciseDto dto)
    {
        var exercise = await db.Exercises
            .FirstOrDefaultAsync(e => e.Id == id)
            ?? throw new NotFoundException($"Exercise with id {id} was not found.");

        if (await db.Exercises.AnyAsync(e => e.Id != id && e.Name == dto.Name))
            throw new ConflictException($"Exercise with name '{dto.Name}' already exists.");

        dto.Adapt(exercise);
        await db.SaveChangesAsync();

        return exercise.Adapt<ExerciseDto>();
    }

    public async Task DeleteAsync(int id)
    {
        var exercise = await db.Exercises
            .FirstOrDefaultAsync(e => e.Id == id)
            ?? throw new NotFoundException($"Exercise with id {id} was not found.");

        if (await db.WorkoutExercises.AnyAsync(we => we.ExerciseId == id))
            throw new ConflictException($"Exercise '{exercise.Name}' cannot be deleted because it is used in existing workouts.");

        db.Exercises.Remove(exercise);
        await db.SaveChangesAsync();
    }

    public async Task<ExerciseProgressDto> GetProgressAsync(int userId, int id, ExerciseProgressQueryParameters parameters)
    {
        var exercise = await db.Exercises
            .AsNoTracking()
            .FirstOrDefaultAsync(e => e.Id == id)
            ?? throw new NotFoundException($"Exercise with id {id} was not found.");

        var query = db.WorkoutExercises
            .AsNoTracking()
            .Where(we => we.ExerciseId == id && we.Workout.UserId == userId && we.Sets.Any());

        if (parameters.From is not null)
            query = query.Where(we => we.Workout.Date >= parameters.From);

        if (parameters.To is not null)
            query = query.Where(we => we.Workout.Date <= parameters.To);

        var entries = await query
            .OrderBy(we => we.Workout.Date)
            .ThenBy(we => we.WorkoutId)
            .Select(we => new ProgressEntryDto
            {
                WorkoutId = we.WorkoutId,
                Date = we.Workout.Date,
                MaxWeightKg = we.Sets.Max(s => s.WeightKg),
                TotalReps = we.Sets.Sum(s => s.Reps),
                VolumeKg = Math.Round(we.Sets.Sum(s => s.WeightKg * s.Reps), 2)
            })
            .ToListAsync();

        return new ExerciseProgressDto
        {
            ExerciseId = exercise.Id,
            ExerciseName = exercise.Name,
            MuscleGroup = exercise.MuscleGroup,
            PersonalBestKg = entries.Count > 0 ? entries.Max(e => e.MaxWeightKg) : null,
            TotalWorkouts = entries.Count,
            Entries = entries
        };
    }
}