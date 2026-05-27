namespace RecipeNest.API.Models
{
    // Recipe represents a single recipe created by a chef
    // Entity Framework Core reads this class and creates the Recipes table in SQL Server
    public class Recipe
    {
        // Primary key - EF Core auto-increments this for each new recipe
        public int Id { get; set; }

        // Core recipe information
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;

        // Ingredients stored as a single string, separated by new lines
        public string Ingredients { get; set; } = string.Empty;

        // Step by step instructions for the recipe
        public string Instructions { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        // Optional image URL - displayed as a thumbnail on the recipe card
        public string ImageUrl { get; set; } = string.Empty;

        // Automatically set to current UTC time when recipe is created
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Foreign key - links this recipe to the chef who created it
        // EF Core uses this to enforce the relationship in the database
        public int ChefId { get; set; }

        // Navigation property - allows EF Core to load the related Chef object
        // Used when fetching recipe details to display the chef's name
        public Chef Chef { get; set; } = null!;
    }
}