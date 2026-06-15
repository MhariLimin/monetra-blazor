using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Monetra.Application.Abstractions;
using Monetra.Infrastructure.Identity;
using Monetra.Infrastructure.Persistence;

namespace Monetra.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("Monetra")
            ?? "server=localhost;port=3306;database=monetra;user=monetra;password=monetra";
        services.AddDbContext<MonetraDbContext>(options =>
            options.UseMySql(connectionString, new MySqlServerVersion(new Version(8, 0, 36))));

        services.AddIdentityCore<ApplicationUser>(options =>
            {
                options.Password.RequiredLength = 8;
                options.Password.RequireNonAlphanumeric = false;
                options.User.RequireUniqueEmail = true;
            })
            .AddRoles<IdentityRole>()
            .AddEntityFrameworkStores<MonetraDbContext>()
            .AddSignInManager()
            .AddDefaultTokenProviders();

        services.AddScoped<IMonetraRepository, MonetraRepository>();
        return services;
    }
}
