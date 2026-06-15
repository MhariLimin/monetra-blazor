using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Identity;
using Monetra.Application;
using Monetra.Infrastructure;
using Monetra.Infrastructure.Identity;
using Monetra.Infrastructure.Persistence;
using Monetra.Web.Components;

var builder = WebApplication.CreateBuilder(args);

builder.Logging.ClearProviders();
builder.Logging.AddConsole();
builder.Logging.AddDebug();

builder.Services.AddRazorComponents().AddInteractiveServerComponents();
var dataProtectionPath = builder.Configuration["DataProtection:KeysPath"]
    ?? Path.Combine(builder.Environment.ContentRootPath, ".keys");
builder.Services.AddDataProtection()
    .SetApplicationName("Monetra")
    .PersistKeysToFileSystem(new DirectoryInfo(dataProtectionPath));
builder.Services.AddCascadingAuthenticationState();
builder.Services.AddAuthentication(IdentityConstants.ApplicationScheme).AddIdentityCookies();
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("Operations", policy => policy.RequireRole(DatabaseSeeder.AdminRole, DatabaseSeeder.SupportRole));
    options.AddPolicy("Administrators", policy => policy.RequireRole(DatabaseSeeder.AdminRole));
});
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseAuthentication();
app.UseAuthorization();
app.UseAntiforgery();

app.MapPost("/account/login", async (HttpContext context, SignInManager<ApplicationUser> signInManager) =>
{
    var form = await context.Request.ReadFormAsync();
    var email = form["email"].ToString();
    var password = form["password"].ToString();
    var returnUrl = form["returnUrl"].ToString();
    var result = await signInManager.PasswordSignInAsync(email, password, false, lockoutOnFailure: true);
    return result.Succeeded
        ? Results.LocalRedirect(string.IsNullOrWhiteSpace(returnUrl) ? "/dashboard" : returnUrl)
        : Results.LocalRedirect($"/login?error={Uri.EscapeDataString("Invalid email or password.")}");
}).AllowAnonymous();

app.MapPost("/account/logout", async (SignInManager<ApplicationUser> signInManager) =>
{
    await signInManager.SignOutAsync();
    return Results.LocalRedirect("/login");
}).RequireAuthorization();

app.MapRazorComponents<App>().AddInteractiveServerRenderMode();

if (builder.Configuration.GetValue<bool>("Seed:Enabled"))
{
    await DatabaseSeeder.SeedAsync(app.Services, builder.Configuration);
}

app.Run();
