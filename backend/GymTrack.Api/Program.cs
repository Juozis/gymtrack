using System.Text.Json.Serialization;
using GymTrack.Api.Data;
using GymTrack.Api.Services;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddDbContext<GymTrackDbContext>(options => 
    options.UseNpgsql(builder.Configuration.GetConnectionString("Default"))
        .UseSeeding((context, _) => DbSeeder.Seed(context))
        .UseAsyncSeeding((context, _, _) =>
        {
            DbSeeder.Seed(context);
            return Task.CompletedTask;
        }));

builder.Services.AddScoped<IExerciseService, ExerciseService>();

builder.Services.AddOpenApi();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<GymTrackDbContext>();
    db.Database.Migrate();
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
