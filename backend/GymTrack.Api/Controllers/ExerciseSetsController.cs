using GymTrack.Api.Auth;
using GymTrack.Api.Dtos;
using GymTrack.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GymTrack.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/workouts/{workoutId:int}/exercises/{workoutExerciseId:int}/sets")]
[Produces("application/json")]
[ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
public class ExerciseSetsController(IExerciseSetService exerciseSetService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("List sets of a workout exercise")]
    public async Task<ActionResult<List<ExerciseSetDto>>> GetAll(int workoutId, int workoutExerciseId)
    {
        var sets = await exerciseSetService.GetAllAsync(User.GetUserId(), workoutId, workoutExerciseId);
        return Ok(sets.Select(s => WithLinks(s, workoutId)).ToList());
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("Get a set")]
    public async Task<ActionResult<ExerciseSetDto>> GetById(int workoutId, int workoutExerciseId, int id)
    {
        return Ok(WithLinks(await exerciseSetService.GetByIdAsync(User.GetUserId(), workoutId, workoutExerciseId, id), workoutId));
    }

    [HttpPost]
    [Consumes("application/json")]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status415UnsupportedMediaType)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status422UnprocessableEntity)]
    [EndpointSummary("Add a set to a workout exercise")]
    public async Task<ActionResult<ExerciseSetDto>> Create(
        int workoutId, int workoutExerciseId, [FromBody] CreateExerciseSetDto dto)
    {
        var created = await exerciseSetService.CreateAsync(User.GetUserId(), workoutId, workoutExerciseId, dto);
        return CreatedAtAction(nameof(GetById), new { workoutId, workoutExerciseId, id = created.Id },
            WithLinks(created, workoutId));
    }

    [HttpPut("{id:int}")]
    [Consumes("application/json")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status415UnsupportedMediaType)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status422UnprocessableEntity)]
    [EndpointSummary("Update a set")]
    public async Task<ActionResult<ExerciseSetDto>> Update(
        int workoutId, int workoutExerciseId, int id, [FromBody] UpdateExerciseSetDto dto)
    {
        return Ok(WithLinks(await exerciseSetService.UpdateAsync(User.GetUserId(), workoutId, workoutExerciseId, id, dto), workoutId));
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("Delete a set")]
    public async Task<IActionResult> Delete(int workoutId, int workoutExerciseId, int id)
    {
        await exerciseSetService.DeleteAsync(User.GetUserId(), workoutId, workoutExerciseId, id);
        return NoContent();
    }

    private static ExerciseSetDto WithLinks(ExerciseSetDto set, int workoutId) => set with
    {
        Links = new Dictionary<string, LinkDto>
        {
            ["self"] = new($"/api/workouts/{workoutId}/exercises/{set.WorkoutExerciseId}/sets/{set.Id}")
        }
    };
}
