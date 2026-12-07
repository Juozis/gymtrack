namespace GymTrack.Api.Entities;

public class Workout
{
    public int Id { get; set; }
    public DateOnly Date { get; set; }
    public int DurationMinutes { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public ICollection<WorkoutExercise> WorkoutExercises { get; set; } = [];
}