using GymTrack.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace GymTrack.Api.Data;

public class GymTrackDbContext(DbContextOptions<GymTrackDbContext> options) : DbContext(options)
{
    public DbSet<Exercise> Exercises => Set<Exercise>();
    public DbSet<Workout> Workouts => Set<Workout>();
    public DbSet<WorkoutExercise> WorkoutExercises => Set<WorkoutExercise>();
    public DbSet<ExerciseSet> ExerciseSets => Set<ExerciseSet>();
    public DbSet<User> Users => Set<User>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(entity =>
        {
            entity.Property(u => u.Email).HasMaxLength(254);
            entity.Property(u => u.DisplayName).HasMaxLength(50);
            entity.Property(u => u.PasswordHash).HasMaxLength(500);
            entity.Property(u => u.Role).HasConversion<string>().HasMaxLength(20);
            entity.HasIndex(u => u.Email).IsUnique();
        });

        modelBuilder.Entity<RefreshToken>(entity =>
        {
            entity.Property(rt => rt.TokenHash).HasMaxLength(64);
            entity.HasIndex(rt => rt.TokenHash).IsUnique();
            entity.HasIndex(rt => rt.FamilyId);

            entity.HasOne(rt => rt.User)
                .WithMany(u => u.RefreshTokens)
                .HasForeignKey(rt => rt.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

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

            entity.HasOne(w => w.User)
                .WithMany(u => u.Workouts)
                .HasForeignKey(w => w.UserId)
                .OnDelete(DeleteBehavior.Cascade);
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
