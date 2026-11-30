namespace GymTrack.Api.Entities;

public class WorkoutExercise
{
    public int Id { get; set; }
    public int ExerciseNumber { get; set; }
    public string? Notes { get; set; }

    public int WorkoutId { get; set; }
    public Workout Workout { get; set; } = null!;

    public int ExerciseId { get; set; }
    public Exercise Exercise { get; set; } = null!;

    public ICollection<ExerciseSet> Sets { get; set; } = [];
}
