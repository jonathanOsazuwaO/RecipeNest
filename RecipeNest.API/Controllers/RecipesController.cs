using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using RecipeNest.API.Data;
using RecipeNest.API.Models;

namespace RecipeNest.API.Controllers
{
    // RecipesController handles all recipe CRUD operations
    // Read operations are public, write operations require a valid JWT token
    [ApiController]
    [Route("api/[controller]")]
    public class RecipesController : ControllerBase
    {
        // AppDbContext injected via constructor - used for all database operations
        private readonly AppDbContext _context;

        public RecipesController(AppDbContext context)
        {
            _context = context;
        }

        // GET /api/Recipes
        // Returns all recipes with their chef's name - publicly accessible
        [HttpGet]