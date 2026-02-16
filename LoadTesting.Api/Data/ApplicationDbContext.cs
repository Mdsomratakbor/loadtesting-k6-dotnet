using LoadTesting.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace LoadTesting.Api.Data;

public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : DbContext(options)
{
    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(entity =>
        {
            entity.Property(p => p.Name).IsRequired().HasMaxLength(200);
            entity.Property(p => p.Description).HasMaxLength(1000);
            entity.Property(p => p.Price).HasPrecision(18, 2);
            entity.Property(p => p.CreatedAt).HasDefaultValueSql("CURRENT_TIMESTAMP");
        });

        // Seed baseline products to support quick load test setup
        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Name = "Laptop", Description = "Entry level device", Price = 799.99m, Stock = 25, CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 2, Name = "Noise Cancelling Headphones", Description = "Travel ready", Price = 199.50m, Stock = 80, CreatedAt = new DateTime(2024, 1, 2, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 3, Name = "Mechanical Keyboard", Description = "Tactile switches", Price = 129.00m, Stock = 50, CreatedAt = new DateTime(2024, 1, 3, 0, 0, 0, DateTimeKind.Utc) },
            new Product { Id = 4, Name = "USB-C Hub", Description = "7-in-1 dock", Price = 59.99m, Stock = 150, CreatedAt = new DateTime(2024, 1, 4, 0, 0, 0, DateTimeKind.Utc) }
        );
    }
}
