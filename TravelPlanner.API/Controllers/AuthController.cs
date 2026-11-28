using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TravelPlanner.API.Data;
using TravelPlanner.API.Models;

namespace TravelPlanner.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly PasswordHasher<User> _passwordHasher = new();

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    // Реєстрація користувача
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Name) ||
            string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new { message = "Заповни всі поля." });
        }

        if (request.Password.Length < 8)
        {
            return BadRequest(new
            {
                message = "Пароль повинен містити щонайменше 8 символів."
            });
        }

        string email = request.Email.Trim().ToLowerInvariant();

        bool emailExists = await _context.Users
            .AnyAsync(user => user.Email == email);

        if (emailExists)
        {
            return BadRequest(new
            {
                message = "Користувач із такою електронною поштою вже існує."
            });
        }

        var user = new User
        {
            Name = request.Name.Trim(),
            Email = email
        };

        user.PasswordHash = _passwordHasher.HashPassword(
            user,
            request.Password
        );

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Реєстрація успішна!",
            user = new
            {
                user.Id,
                user.Name,
                user.Email
            }
        });
    }

    // Вхід користувача
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new
            {
                message = "Введи електронну пошту та пароль."
            });
        }

        string email = request.Email.Trim().ToLowerInvariant();

        var user = await _context.Users
            .FirstOrDefaultAsync(user => user.Email == email);

        if (user == null)
        {
            return Unauthorized(new
            {
                message = "Неправильна електронна пошта або пароль."
            });
        }

        var result = _passwordHasher.VerifyHashedPassword(
            user,
            user.PasswordHash,
            request.Password
        );

        if (result == PasswordVerificationResult.Failed)
        {
            return Unauthorized(new
            {
                message = "Неправильна електронна пошта або пароль."
            });
        }

        return Ok(new
        {
            message = "Вхід успішний!",
            user = new
            {
                user.Id,
                user.Name,
                user.Email
            }
        });
    }
}
