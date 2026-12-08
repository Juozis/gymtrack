using GymTrack.Api.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace GymTrack.Api.Data;

public static class DbSeeder
{
    public static void Seed(DbContext context)
    {
        if (context.Set<Exercise>().Any())
            return;

        var bench = new Exercise { Name = "Bench Press", Description = "Barbell press lying on a flat bench.", MuscleGroup = MuscleGroup.Chest };
        var inclineDumbbell = new Exercise { Name = "Incline Dumbbell Press", Description = "Dumbbell press on a bench inclined at 30–45°, emphasizing the upper chest.", MuscleGroup = MuscleGroup.Chest };
        var deadlift = new Exercise { Name = "Deadlift", Description = "Lifting a barbell from the floor to a fully upright position.", MuscleGroup = MuscleGroup.Back };
        var pullUp = new Exercise { Name = "Pull-Up", Description = "Wide-grip pull-ups on a horizontal bar.", MuscleGroup = MuscleGroup.Back };
        var squat = new Exercise { Name = "Back Squat", Description = "Barbell squat with the bar on the upper back, down to parallel.", MuscleGroup = MuscleGroup.Legs };
        var legPress = new Exercise { Name = "Leg Press", Description = "Pushing a weighted platform with the legs on a seated machine.", MuscleGroup = MuscleGroup.Legs };
        var overheadPress = new Exercise { Name = "Overhead Press", Description = "Standing barbell press from the chest to overhead.", MuscleGroup = MuscleGroup.Shoulders };
        var lateralRaise = new Exercise { Name = "Lateral Raise", Description = "Raising dumbbells out to the sides up to shoulder height.", MuscleGroup = MuscleGroup.Shoulders };
        var bicepsCurl = new Exercise { Name = "Barbell Curl", Description = "Standing elbow flexion with a barbell.", MuscleGroup = MuscleGroup.Arms };
        var tricepsPushdown = new Exercise { Name = "Triceps Rope Pushdown", Description = "Extending the arms downward on a high cable pulley with a rope attachment.", MuscleGroup = MuscleGroup.Arms };
        var legRaise = new Exercise { Name = "Hanging Leg Raise", Description = "Raising straight legs while hanging from a bar.", MuscleGroup = MuscleGroup.Core };

        context.Set<Exercise>().AddRange(bench, inclineDumbbell, deadlift, pullUp, squat, legPress,
            overheadPress, lateralRaise, bicepsCurl, tricepsPushdown, legRaise);

        var admin = CreateUser("admin@gymtrack.lt", "Gym Admin", "Admin123!", UserRole.Admin);
        var jonas = CreateUser("jonas@gymtrack.lt", "Jonas Petrauskas", "User123!", UserRole.User);
        var ieva = CreateUser("ieva@gymtrack.lt", "Ieva Kazlauskienė", "User123!", UserRole.User);

        context.Set<User>().AddRange(admin, jonas, ieva);

        context.Set<Workout>().AddRange(
            new Workout
            {
                User = jonas,
                Date = new DateOnly(2026, 11, 2), DurationMinutes = 60, Title = "Chest & Triceps",
                Description = "First week back after a break, lighter weights.",
                WorkoutExercises =
                [
                    Entry(1, bench, "Warm-up with an empty bar.", (60m, 10), (65m, 8), (70m, 6)),
                    Entry(2, inclineDumbbell, null, (22.5m, 10), (22.5m, 9)),
                    Entry(3, tricepsPushdown, null, (25m, 12), (27.5m, 10))
                ]
            },
            new Workout
            {
                User = ieva,
                Date = new DateOnly(2026, 11, 4), DurationMinutes = 65, Title = "Back & Biceps",
                WorkoutExercises =
                [
                    Entry(1, deadlift, "Belt from the third set.", (100m, 5), (110m, 5), (120m, 3)),
                    Entry(2, pullUp, "Bodyweight.", (0m, 10), (0m, 8), (0m, 7)),
                    Entry(3, bicepsCurl, null, (30m, 10), (30m, 9))
                ]
            },
            new Workout
            {
                User = jonas,
                Date = new DateOnly(2026, 11, 6), DurationMinutes = 70, Title = "Legs",
                Description = "Squats to parallel, good form.",
                WorkoutExercises =
                [
                    Entry(1, squat, null, (80m, 8), (90m, 6), (100m, 5)),
                    Entry(2, legPress, null, (160m, 12), (180m, 10)),
                    Entry(3, legRaise, null, (0m, 12), (0m, 10))
                ]
            },
            new Workout
            {
                User = ieva,
                Date = new DateOnly(2026, 11, 9), DurationMinutes = 60, Title = "Chest & Shoulders",
                WorkoutExercises =
                [
                    Entry(1, bench, null, (62.5m, 10), (67.5m, 8), (72.5m, 6)),
                    Entry(2, overheadPress, null, (40m, 8), (42.5m, 6)),
                    Entry(3, lateralRaise, "Slow negatives.", (10m, 15), (10m, 12))
                ]
            },
            new Workout
            {
                User = jonas,
                Date = new DateOnly(2026, 11, 13), DurationMinutes = 75, Title = "Legs & Core",
                Description = "New squat personal record.",
                WorkoutExercises =
                [
                    Entry(1, squat, null, (85m, 8), (95m, 6), (105m, 4)),
                    Entry(2, legPress, null, (180m, 10), (190m, 8)),
                    Entry(3, legRaise, null, (0m, 15), (0m, 12))
                ]
            },
            new Workout
            {
                User = ieva,
                Date = new DateOnly(2026, 11, 16), DurationMinutes = 55, Title = "Chest & Triceps",
                Description = "Bench press up to 75 kg.",
                WorkoutExercises =
                [
                    Entry(1, bench, null, (65m, 10), (70m, 8), (75m, 5)),
                    Entry(2, tricepsPushdown, null, (27.5m, 12), (30m, 10))
                ]
            });

        context.SaveChanges();
    }

    private static readonly PasswordHasher<User> PasswordHasher = new();

    private static User CreateUser(string email, string displayName, string password, UserRole role)
    {
        var user = new User { Email = email, DisplayName = displayName, Role = role };
        user.PasswordHash = PasswordHasher.HashPassword(user, password);
        return user;
    }

    private static WorkoutExercise Entry(int exerciseNumber, Exercise exercise, string? notes,
        params (decimal WeightKg, int Reps)[] sets) => new()
    {
        ExerciseNumber = exerciseNumber,
        Exercise = exercise,
        Notes = notes,
        Sets = sets
            .Select((set, index) => new ExerciseSet { SetNumber = index + 1, WeightKg = set.WeightKg, Reps = set.Reps })
            .ToList()
    };
}