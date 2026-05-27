using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using RecipeNest.API.Data;

var builder = WebApplication.CreateBuilder(args);

// Register the database context with the dependency injection container
// EF Core reads the connection string from appsettings.json to connect to SQL Server
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Configure JWT Bearer authentication
// This middleware validates the JWT token on every protected request
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            // Validate the token was issued by our API
            ValidateIssuer = true,
            // Validate the token is intended for our client
            ValidateAudience = true,
            // Validate the token has not expired
            ValidateLifetime = true,
            // Validate the token signature using our secret key
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
        };
    });

// Configure CORS (Cross-Origin Resource Sharing)
// This is required to allow the React frontend on port 3000
// to make HTTP requests to the API on port 5003
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

// Register controllers so the API can handle HTTP requests
builder.Services.AddControllers();

// Register Swagger for API documentation and manual endpoint testing
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Enable Swagger UI in development mode only
// Available at http://localhost:5003/swagger/index.html
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Middleware pipeline - order matters here
// CORS must come before authentication and authorisation
app.UseCors("AllowReact");

// Authentication checks who the user is (validates the JWT token)
app.UseAuthentication();

// Authorisation checks what the user is allowed to do
app.UseAuthorization();

// Map controller routes so HTTP requests reach the correct controller
app.MapControllers();

app.Run();