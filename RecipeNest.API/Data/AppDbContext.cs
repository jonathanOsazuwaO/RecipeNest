using Microsoft.EntityFrameworkCore;
using RecipeNest.API.Models;

namespace RecipeNest.API.Data
{
    // AppDbContext is the bridge between the C# application and the SQL Server database
    // It inherits from DbContext which is the base Entity Framework Core class
    public class AppDbContext : DbContext
    {
        // Constructor - receives database options from Program.cs via dependency injection
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // DbSet properties represent the database tables
        // EF Core uses these to translate LINQ queries into SQL at runtime
        public DbSet<Chef> Chefs { get; set; }
        public DbSet<Recipe> Recipes { get; set; }

        // OnModelCreating is called by EF Core when the database schema is being built
        // This is where relationships and constraints are configured using Fluent API
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Configure the one-to-many relationship between Chef and Recipe
            // One chef can have many recipes, each recipe belongs to one chef
            modelBuilder.Entity<Recipe>()
                .HasOne(r => r.Chef)        // Each recipe has one chef
                .WithMany(c