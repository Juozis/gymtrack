using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GymTrack.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddUserDisplayName : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "DisplayName",
                table: "Users",
                type: "character varying(50)",
                maxLength: 50,
                nullable: false,
                defaultValue: "");

            // Users created before this migration get the part of their email before '@'.
            migrationBuilder.Sql(
                """UPDATE "Users" SET "DisplayName" = LEFT(split_part("Email", '@', 1), 50) WHERE "DisplayName" = '';""");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "DisplayName",
                table: "Users");
        }
    }
}
