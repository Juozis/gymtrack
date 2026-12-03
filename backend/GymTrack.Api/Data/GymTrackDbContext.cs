using GymTrack.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace GymTrack.Api.Data;

public class GymTrackDbContext(DbContextOptions<GymTrackDbContext> options) : DbContext(options)
{
    public DbSet<Exercise> Exercises => Set<Exercise>();
    public DbSet<Workout> Workouts => Set<Workout>();
    public DbSet<WorkoutExercise> WorkoutExercises => Set<WorkoutExercise>();
    public DbSet<ExerciseSet> ExerciseSets => Set<ExerciseSet>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Exercise>(entity =>
        {
            entity.Property(e => e.Name).HasMaxLength(100);
            entity.Property(e => e.Description).HasMaxLength(1000);
            entity.Property(e => e.MuscleGroup).HasConversion<string>().HasMaxLength(20);
            entity.HasIndex(e => e.Name).IsUnique();
        });

        modelBuilder.Entity<Workout>(entity =>
        {
            entity.Property(w => w.Title).HasMaxLength(100);
            entity.Property(w => w.Description).HasMaxLength(1000);
        });

        modelBuilder.Entity<WorkoutExercise>(entity =>
        {
            entity.Property(we => we.Notes).HasMaxLength(500);
            entity.HasIndex(we => new { we.WorkoutId, we.ExerciseNumber }).IsUnique();

            entity.HasOne(we => we.Workout)
                .WithMany(w => w.WorkoutExercises)
                .HasForeignKey(we => we.WorkoutId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(we => we.Exercise)
                .WithMany(e => e.WorkoutExercises)
                .HasForeignKey(we => we.ExerciseId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<ExerciseSet>(entity =>
        {
            entity.Property(es => es.WeightKg).HasPrecision(6, 2);
            entity.HasIndex(es => new { es.WorkoutExerciseId, es.SetNumber }).IsUnique();

            entity.HasOne(es => es.WorkoutExercise)
                .WithMany(we => we.Sets)
                .HasForeignKey(es => es.WorkoutExerciseId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
