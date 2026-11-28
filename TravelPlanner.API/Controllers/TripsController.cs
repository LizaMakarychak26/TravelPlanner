

using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TravelPlanner.API.Data;
using TravelPlanner.API.Models;

namespace TravelPlanner.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TripsController : ControllerBase
{
    private readonly AppDbContext _context;

    public TripsController(AppDbContext context)
    {
        _context = context;
    }

    // Отримання всіх подорожей користувача
    [HttpGet("user/{userId:int}")]
    public async Task<IActionResult> GetTrips(int userId)
    {
        var trips = await _context.Trips
            .Where(trip => trip.UserId == userId)
            .ToListAsync();

        return Ok(trips);
    }

    // Створення нової подорожі
    [HttpPost]
    public async Task<IActionResult> CreateTrip(Trip trip)
    {
        bool userExists = await _context.Users
            .AnyAsync(user => user.Id == trip.UserId);

        if (!userExists)
        {
            return NotFound(new
            {
                message = "Користувача не знайдено."
            });
        }

        if (string.IsNullOrWhiteSpace(trip.Name) ||
            string.IsNullOrWhiteSpace(trip.City) ||
            string.IsNullOrWhiteSpace(trip.Country))
        {
            return BadRequest(new
            {
                message = "Заповни обов'язкові поля."
            });
        }

        if (trip.EndDate < trip.StartDate || trip.Budget < 0)
        {
            return BadRequest(new
            {
                message = "Перевір дати та бюджет подорожі."
            });
        }

        trip.Id = 0;
        trip.User = null;

        _context.Trips.Add(trip);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Подорож успішно збережена!",
            trip
        });
    }

    // Редагування подорожі
    [HttpPut("{id:int}/user/{userId:int}")]
    public async Task<IActionResult> UpdateTrip(
        int id,
        int userId,
        [FromBody] Trip updatedTrip)
    {
        var trip = await _context.Trips
            .FirstOrDefaultAsync(item =>
                item.Id == id && item.UserId == userId);

        if (trip == null)
        {
            return NotFound(new
            {
                message = "Подорож не знайдена."
            });
        }

        if (string.IsNullOrWhiteSpace(updatedTrip.Name) ||
            string.IsNullOrWhiteSpace(updatedTrip.City) ||
            string.IsNullOrWhiteSpace(updatedTrip.Country))
        {
            return BadRequest(new
            {
                message = "Заповни обов'язкові поля."
            });
        }

        if (updatedTrip.EndDate < updatedTrip.StartDate ||
            updatedTrip.Budget < 0)
        {
            return BadRequest(new
            {
                message = "Перевір дати та бюджет подорожі."
            });
        }

        trip.Name = updatedTrip.Name;
        trip.City = updatedTrip.City;
        trip.Country = updatedTrip.Country;
        trip.StartDate = updatedTrip.StartDate;
        trip.EndDate = updatedTrip.EndDate;
        trip.Budget = updatedTrip.Budget;
        trip.Description = updatedTrip.Description;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Подорож успішно оновлена!",
            trip
        });
    }

    // Видалення подорожі
    [HttpDelete("{id:int}/user/{userId:int}")]
    public async Task<IActionResult> DeleteTrip(int id, int userId)
    {
        var trip = await _context.Trips
            .FirstOrDefaultAsync(item =>
                item.Id == id && item.UserId == userId);

        if (trip == null)
        {
            return NotFound(new
            {
                message = "Подорож не знайдена."
            });
        }

        _context.Trips.Remove(trip);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Подорож видалена."
        });
    }
}
