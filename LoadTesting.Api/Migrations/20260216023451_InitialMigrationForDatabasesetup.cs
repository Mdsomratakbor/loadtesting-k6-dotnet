using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace LoadTesting.Api.Migrations
{
    /// <inheritdoc />
    public partial class InitialMigrationForDatabasesetup : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    Price = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    Stock = table.Column<int>(type: "int", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "CURRENT_TIMESTAMP")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "CreatedAt", "Description", "Name", "Price", "Stock" },
                values: new object[,]
                {
                    { 1, new DateTime(2026, 2, 16, 2, 34, 50, 278, DateTimeKind.Utc).AddTicks(2942), "Entry level device", "Laptop", 799.99m, 25 },
                    { 2, new DateTime(2026, 2, 16, 2, 34, 50, 278, DateTimeKind.Utc).AddTicks(4154), "Travel ready", "Noise Cancelling Headphones", 199.50m, 80 },
                    { 3, new DateTime(2026, 2, 16, 2, 34, 50, 278, DateTimeKind.Utc).AddTicks(4156), "Tactile switches", "Mechanical Keyboard", 129.00m, 50 },
                    { 4, new DateTime(2026, 2, 16, 2, 34, 50, 278, DateTimeKind.Utc).AddTicks(4157), "7-in-1 dock", "USB-C Hub", 59.99m, 150 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Products");
        }
    }
}
