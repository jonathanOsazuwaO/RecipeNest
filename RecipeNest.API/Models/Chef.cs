namespace RecipeNest.API.Models
{
    // Chef represents a registered user of the platform
    // Entity Framework Core reads this class and creates the Chefs table in SQL Server
    public class Chef
    {
        // Primary key - EF Core auto-increments this for each new chef
        public int Id { get; set; }

        // Basic profile information
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;

        // Passwords are never stored as plain text
        // BCrypt hashes the password before it is saved here
        public string PasswordHash { get; set; } = string.Empty;

        public string Bio { get; set; } = string.Empty;
        public string ProfileImage { get; set; } = string.Empty;

        // Automatically set to the current UTC time when a chef registers
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation property - tells EF Core that one chef can have many recipes
        // This is how the one-to-many relationship is established
        public List<Recipe> Recipes { get; set; } = new List<Recipe>();
    }
}