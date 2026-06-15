using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Monetra.Domain.Entities;
using Monetra.Domain.Enums;
using Monetra.Infrastructure.Identity;

namespace Monetra.Infrastructure.Persistence;

public static class DatabaseSeeder
{
    public const string AdminRole = "Admin";
    public const string SupportRole = "Support Staff";

    public static async Task SeedAsync(IServiceProvider services, IConfiguration configuration)
    {
        using var scope = services.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<MonetraDbContext>();
        await dbContext.Database.MigrateAsync();

        var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();
        foreach (var role in new[] { AdminRole, SupportRole })
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole(role));
            }
        }

        var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        var adminPassword = configuration["Seed:AdminPassword"]
            ?? throw new InvalidOperationException("Seed:AdminPassword is required when seeding is enabled.");
        var supportPassword = configuration["Seed:SupportPassword"]
            ?? throw new InvalidOperationException("Seed:SupportPassword is required when seeding is enabled.");
        await EnsureUserAsync(userManager, configuration["Seed:AdminEmail"] ?? "admin@monetra.local",
            adminPassword, "Monetra Admin", AdminRole);
        await EnsureUserAsync(userManager, configuration["Seed:SupportEmail"] ?? "support@monetra.local",
            supportPassword, "Support Staff", SupportRole);

        if (await dbContext.Customers.AnyAsync())
        {
            return;
        }

        var customer = new Customer
        {
            Name = "Sarah Chen",
            Email = "sarah@acmecorp.com",
            Company = "Acme Corp",
            Status = CustomerStatus.Active
        };
        var subscription = new Subscription
        {
            Customer = customer,
            PlanName = "Business",
            Amount = 499,
            BillingCycle = BillingCycle.Monthly,
            Status = SubscriptionStatus.Active,
            StartDate = DateOnly.FromDateTime(DateTime.UtcNow.AddMonths(-5))
        };
        var invoice = new Invoice
        {
            Number = $"INV-{DateTime.UtcNow:yyyyMMdd}-1001",
            Customer = customer,
            Subscription = subscription,
            Amount = 499,
            Status = InvoiceStatus.Pending,
            DueDate = DateOnly.FromDateTime(DateTime.UtcNow.AddDays(14))
        };
        dbContext.AddRange(customer, subscription, invoice, new Activity
        {
            Action = "workspace_seeded",
            EntityType = "System",
            Description = "Initial Monetra workspace data was created.",
            PerformedBy = "system"
        });
        await dbContext.SaveChangesAsync();
    }

    private static async Task EnsureUserAsync(UserManager<ApplicationUser> userManager, string email, string password, string displayName, string role)
    {
        var user = await userManager.FindByEmailAsync(email);
        if (user is null)
        {
            user = new ApplicationUser { UserName = email, Email = email, DisplayName = displayName, EmailConfirmed = true };
            var result = await userManager.CreateAsync(user, password);
            if (!result.Succeeded)
            {
                throw new InvalidOperationException(string.Join("; ", result.Errors.Select(x => x.Description)));
            }
        }
        if (!await userManager.IsInRoleAsync(user, role))
        {
            await userManager.AddToRoleAsync(user, role);
        }
    }
}
