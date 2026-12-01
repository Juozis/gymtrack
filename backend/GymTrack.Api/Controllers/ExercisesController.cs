using GymTrack.Api.Dtos;
using GymTrack.Api.Entities;
using GymTrack.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GymTrack.Api.Controllers;

[ApiController]
[Route("api/exercises")]
[Produces("application/json")]
[Consumes("application/json")]
public class ExercisesController(IExerciseService exerciseService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<List<ExerciseDto>>> GetAll([FromQuery] MuscleGroup? muscleGroup)
    {
        var exercises = await exerciseService.GetAllAsync(muscleGroup);
        return Ok(exercises.Select(WithLinks).ToList());
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ExerciseDto>> GetById(int id)
    {
        return Ok(WithLinks(await exerciseService.GetByIdAsync(id)));
    }

    [HttpGet("{id:int}/progress")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ExerciseProgressDto>> GetProgress(
        int id, [FromQuery] ExerciseProgressQueryParameters parameters)
    {
        return Ok(await exerciseService.GetProgressAsync(id, parameters));
    }

    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<ExerciseDto>> Create([FromBody] CreateExerciseDto dto)
    {
        var created = await exerciseService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, WithLinks(created));
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<ExerciseDto>> Update(int id, [FromBody] UpdateExerciseDto dto)
    {
        return Ok(WithLinks(await exerciseService.UpdateAsync(id, dto)));
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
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
