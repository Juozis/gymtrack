using GymTrack.Api.Auth;
using GymTrack.Api.Dtos;
using GymTrack.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GymTrack.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/workouts")]
[Produces("application/json")]
[ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
public class WorkoutsController(IWorkoutService workoutService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [EndpointSummary("List workouts with pagination and date filtering")]
    public async Task<ActionResult<PagedResponse<WorkoutDto>>> GetAll([FromQuery] WorkoutQueryParameters parameters)
    {
        var page = await workoutService.GetAllAsync(User.GetUserId(), parameters);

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
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("Get a workout")]
    public async Task<ActionResult<WorkoutDto>> GetById(int id)
    {
        return Ok(WithLinks(await workoutService.GetByIdAsync(User.GetUserId(), id)));
    }

    [HttpPost]
    [Consumes("application/json")]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status415UnsupportedMediaType)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status422UnprocessableEntity)]
    [EndpointSummary("Create a workout")]
    public async Task<ActionResult<WorkoutDto>> Create([FromBody] CreateWorkoutDto dto)
    {
        var created = await workoutService.CreateAsync(User.GetUserId(), dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, WithLinks(created));
    }

    [HttpPut("{id:int}")]
    [Consumes("application/json")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status415UnsupportedMediaType)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status422UnprocessableEntity)]
    [EndpointSummary("Update a workout")]
    public async Task<ActionResult<WorkoutDto>> Update(int id, [FromBody] UpdateWorkoutDto dto)
    {
        return Ok(WithLinks(await workoutService.UpdateAsync(User.GetUserId(), id, dto)));
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [EndpointSummary("Delete a workout")]
    public async Task<IActionResult> Delete(int id)
    {
        await workoutService.DeleteAsync(User.GetUserId(), id);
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
