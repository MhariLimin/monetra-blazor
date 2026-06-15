# Repository Conventions

## Commands

- `dotnet restore Monetra.sln`
- `dotnet build Monetra.sln`
- `dotnet run --project src/Monetra.Web`
- `dotnet tool restore`
- `dotnet tool run dotnet-ef database update --project src/Monetra.Infrastructure --startup-project src/Monetra.Web`

## Engineering Rules

- Keep domain entities independent of UI and persistence concerns.
- Keep EF Core access inside Infrastructure.
- Use DTOs and application services from Blazor components.
- Record subscription transitions and payment activity.
- Preserve Admin and Support Staff authorization boundaries.
- Apply schema changes through EF Core migrations.
- Keep secrets out of tracked configuration.

## Verification

Run restore and build for every shared change. Add focused tests for service
rules and authorization when the test projects are introduced.
