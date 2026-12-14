using GymTrack.Api.Auth;
using GymTrack.Api.Dtos;
using GymTrack.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GymTrack.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/workouts/{workoutId:int}/exercises")]
[Produces("application/json")]
[ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
public class WorkoutExercisesController(IWorkoutExerciseService workoutExerciseService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("List exercises in a workout")]
    public async Task<ActionResult<List<WorkoutExerciseDto>>> GetAll(int workoutId)
    {
        var workoutExercises = await workoutExerciseService.GetAllAsync(User.GetUserId(), workoutId);
        return Ok(workoutExercises.Select(WithLinks).ToList());
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("Get an exercise in a workout")]
    public async Task<ActionResult<WorkoutExerciseDto>> GetById(int workoutId, int id)
    {
        return Ok(WithLinks(await workoutExerciseService.GetByIdAsync(User.GetUserId(), workoutId, id)));
    }

    [HttpPost]
    [Consumes("application/json")]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status415UnsupportedMediaType)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status422UnprocessableEntity)]
    [EndpointSummary("Add an exercise to a workout")]
    public async Task<ActionResult<WorkoutExerciseDto>> Create(int workoutId, [FromBody] CreateWorkoutExerciseDto dto)
    {
        var created = await workoutExerciseService.CreateAsync(User.GetUserId(), workoutId, dto);
        return CreatedAtAction(nameof(GetById), new { workoutId, id = created.Id }, WithLinks(created));
    }

    [HttpPut("{id:int}")]
    [Consumes("application/json")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status415UnsupportedMediaType)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status422UnprocessableEntity)]
    [EndpointSummary("Update an exercise in a workout")]
    public async Task<ActionResult<WorkoutExerciseDto>> Update(int workoutId, int id, [FromBody] UpdateWorkoutExerciseDto dto)
    {
        return Ok(WithLinks(await workoutExerciseService.UpdateAsync(User.GetUserId(), workoutId, id, dto)));
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("Remove an exercise from a workout")]
    public async Task<IActionResult> Delete(int workoutId, int id)
    {
        await workoutExerciseService.DeleteAsync(User.GetUserId(), workoutId, id);
        return NoContent();
    }

    private static WorkoutExerciseDto WithLinks(WorkoutExerciseDto we) => we with
    {
        Links = new Dictionary<string, LinkDto>
        {
            ["self"] = new($"/api/workouts/{we.WorkoutId}/exercises/{we.Id}"),
            ["sets"] = new($"/api/workouts/{we.WorkoutId}/exercises/{we.Id}/sets"),
            ["exercise"] = new($"/api/exercises/{we.ExerciseId}")
        }
    };
}
