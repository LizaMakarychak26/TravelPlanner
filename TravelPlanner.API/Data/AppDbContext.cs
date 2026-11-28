
using Microsoft.EntityFrameworkCore;
using TravelPlanner.API.Models;

namespace TravelPlanner.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();

    public DbSet<Trip> Trips => Set<Trip>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>()
            .HasIndex(user => user.Email)
            .IsUnique();

        modelBuilder.Entity<Trip>()
            .HasOne(trip => trip.User)
            .WithMany(user => user.Trips)
            .HasForeignKey(trip => trip.UserId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
