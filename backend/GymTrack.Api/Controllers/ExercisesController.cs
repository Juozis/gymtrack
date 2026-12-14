using GymTrack.Api.Auth;
using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;
using GymTrack.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GymTrack.Api.Controllers;

[ApiController]
[Route("api/exercises")]
[Produces("application/json")]
public class ExercisesController(IExerciseService exerciseService) : ControllerBase
{
    [AllowAnonymous]
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [EndpointSummary("List exercises, optionally filtered by muscle group")]
    public async Task<ActionResult<List<ExerciseDto>>> GetAll([FromQuery] MuscleGroup? muscleGroup)
    {
        var exercises = await exerciseService.GetAllAsync(muscleGroup);
        return Ok(exercises.Select(WithLinks).ToList());
    }

    [AllowAnonymous]
    [HttpGet("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("Get an exercise")]
    public async Task<ActionResult<ExerciseDto>> GetById(int id)
    {
        return Ok(WithLinks(await exerciseService.GetByIdAsync(id)));
    }

    [Authorize]
    [HttpGet("{id:int}/progress")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("Get progress report for an exercise")]
    public async Task<ActionResult<ExerciseProgressDto>> GetProgress(
        int id, [FromQuery] ExerciseProgressQueryParameters parameters)
    {
        return Ok(await exerciseService.GetProgressAsync(User.GetUserId(), id, parameters));
    }

    [Authorize(Roles = nameof(UserRole.Admin))]
    [HttpPost]
    [Consumes("application/json")]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status403Forbidden)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status415UnsupportedMediaType)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status422UnprocessableEntity)]
    [EndpointSummary("Create an exercise")]
    public async Task<ActionResult<ExerciseDto>> Create([FromBody] CreateExerciseDto dto)
    {
        var created = await exerciseService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, WithLinks(created));
    }

    [Authorize(Roles = nameof(UserRole.Admin))]
    [HttpPut("{id:int}")]
    [Consumes("application/json")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status403Forbidden)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status415UnsupportedMediaType)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status422UnprocessableEntity)]
    [EndpointSummary("Update an exercise")]
    public async Task<ActionResult<ExerciseDto>> Update(int id, [FromBody] UpdateExerciseDto dto)
    {
        return Ok(WithLinks(await exerciseService.UpdateAsync(id, dto)));
    }

    [Authorize(Roles = nameof(UserRole.Admin))]
    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status403Forbidden)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [EndpointSummary("Delete an exercise")]
    public async Task<IActionResult> Delete(int id)
    {
        await exerciseService.DeleteAsync(id);
        return NoContent();
    }

    private static ExerciseDto WithLinks(ExerciseDto exercise) => exercise with
    {
        Links = new Dictionary<string, LinkDto>
        {
            ["self"] = new($"/api/exercises/{exercise.Id}"),
            ["progress"] = new($"/api/exercises/{exercise.Id}/progress")
        }
    };
}
