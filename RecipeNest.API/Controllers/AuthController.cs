using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using RecipeNest.API.Data;
using RecipeNest.API.Models;

namespace RecipeNest.API.Controllers
{
    // AuthController handles all authentication related endpoints
    // Registration and login are public - no JWT token required
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        // Dependencies injected via constructor - AppDbContext for database access
        // IConfiguration for reading JWT settings from appsettings.json
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public AuthController(AppDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        // POST /api/Auth/register
        // Creates a new chef account
        // Returns 400 if email already exists, 200 if successful
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto dto)
        {
            // LINQ query - checks if the email already exists in the Chefs table
            // AnyAsync returns true if at least one matching record is found
            if (await _context.Chefs.AnyAsync(c => c.Email == dto.Email))
                return BadRequest("Email already registered");

            // Create a new Chef object from the submitted data
            var chef = new Chef
            {
                Name = dto.Name,
                Email = dto.Email,
                // BCrypt hashes the plain text password into a secure one-way hash
                // The original password can never be recovered from this hash
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                Bio = dto.Bio
            };

            // Add the chef to the Db