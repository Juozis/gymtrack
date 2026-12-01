using GymTrack.Api.Dtos;
using GymTrack.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GymTrack.Api.Controllers;

[ApiController]
[Route("api/workouts")]
[Produces("application/json")]
[Consumes("application/json")]
public class WorkoutsController(IWorkoutService workoutService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<PagedResponse<WorkoutDto>>> GetAll([FromQuery] WorkoutQueryParameters parameters)
    {
        var page = await workoutService.GetAllAsync(parameters);

        var links = new Dictionary<string, LinkDto>
        {
            ["self"] = PageLink(parameters, parameters.Page)
        };

        if (parameters.Page > 1)
            links["prev"] = PageLink(parameters, parameters.Page - 1);

        if (parameters.Page < page.TotalPages)
            links["next"] = PageLink(parameters, parameters.Page + 1);

        return Ok(page with
        {
            Items = page.Items.Select(WithLinks).ToList(),
            Links = links
        });
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<WorkoutDto>> GetById(int id)
    {
        return Ok(WithLinks(await workoutService.GetByIdAsync(id)));
    }

    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<WorkoutDto>> Create([FromBody] CreateWorkoutDto dto)
    {
        var created = await workoutService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, WithLinks(created));
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<WorkoutDto>> Update(int id, [FromBody] UpdateWorkoutDto dto)
    {
        return Ok(WithLinks(await workoutService.UpdateAsync(id, dto)));
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id)
    {
        await workoutService.DeleteAsync(id);
        return NoContent();
    }

    private static WorkoutDto WithLinks(WorkoutDto workout) => workout with
    {
        Links = new Dictionary<string, LinkDto>
        {
            ["self"] = new($"/api/workouts/{workout.Id}"),
            ["exercises"] = new($"/api/workouts/{workout.Id}/exercises")
        }
    };

    private static LinkDto PageLink(WorkoutQueryParameters parameters, int page)
    {
        var query = $"page={page}&pageSize={parameters.PageSize}";

        if (parameters.From is not null)
            query += $"&from={parameters.From.Value:yyyy-MM-dd}";

        if (parameters.To is not null)
            query += $"&to={parameters.To.Value:yyyy-MM-dd}";

        return new LinkDto($"/api/workouts?{query}");
    }
}
