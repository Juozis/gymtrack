using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GymTrack.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddUniqueExerciseAndSetNumberIndexes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_WorkoutExercises_WorkoutId",
                table: "WorkoutExercises");

            migrationBuilder.DropIndex(
                name: "IX_ExerciseSets_WorkoutExerciseId",
                table: "ExerciseSets");

            migrationBuilder.CreateIndex(
                name: "IX_WorkoutExercises_WorkoutId_ExerciseNumber",
                table: "WorkoutExercises",
                columns: new[] { "WorkoutId", "ExerciseNumber" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_ExerciseSets_WorkoutExerciseId_SetNumber",
                table: "ExerciseSets",
                columns: new[] { "WorkoutExerciseId", "SetNumber" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_WorkoutExercises_WorkoutId_ExerciseNumber",
                table: "WorkoutExercises");

            migrationBuilder.DropIndex(
                name: "IX_ExerciseSets_WorkoutExerciseId_SetNumber",
                table: "ExerciseSets");

            migrationBuilder.CreateIndex(
                name: "IX_WorkoutExercises_WorkoutId",
                table: "WorkoutExercises",
                column: "WorkoutId");

            migrationBuilder.CreateIndex(
                name: "IX_ExerciseSets_WorkoutExerciseId",
                table: "ExerciseSets",
                column: "WorkoutExerciseId");
        }
    }
}
