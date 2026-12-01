using GymTrack.Api.Dtos;
using GymTrack.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GymTrack.Api.Controllers;

[ApiController]
[Route("api/workouts/{workoutId:int}/exercises/{workoutExerciseId:int}/sets")]
[Produces("application/json")]
[Consumes("application/json")]
public class ExerciseSetsController(IExerciseSetService exerciseSetService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<List<ExerciseSetDto>>> GetAll(int workoutId, int workoutExerciseId)
    {
        return Ok(await exerciseSetService.GetAllAsync(workoutId, workoutExerciseId));
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ExerciseSetDto>> GetById(int workoutId, int workoutExerciseId, int id)
    {
        return Ok(await exerciseSetService.GetByIdAsync(workoutId, workoutExerciseId, id));
    }

    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<ExerciseSetDto>> Create(
        int workoutId, int workoutExerciseId, [FromBody] CreateExerciseSetDto dto)
    {
        var created = await exerciseSetService.CreateAsync(workoutId, workoutExerciseId, dto);
        return CreatedAtAction(nameof(GetById), new { workoutId, workoutExerciseId, id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<ExerciseSetDto>> Update(
        int workoutId, int workoutExerciseId, int id, [FromBody] UpdateExerciseSetDto dto)
    {
        return Ok(await exerciseSetService.UpdateAsync(workoutId, workoutExerciseId, id, dto));
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int workoutId, int workoutExerciseId, int id)
    {
        await exerciseSetService.DeleteAsync(workoutId, workoutExerciseId, id);
        return NoContent();
    }
}