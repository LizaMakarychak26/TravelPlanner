namespace TravelPlanner.API.Models;

public class Trip
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string City { get; set; } = string.Empty;

    public string Country { get; set; } = string.Empty;

    public DateOnly StartDate { get; set; }

    public DateOnly EndDate { get; set; }

    public decimal Budget { get; set; }

    public string Description { get; set; } = string.Empty;

    public int UserId { get; set; }

    public User? User { get; set; }
}
