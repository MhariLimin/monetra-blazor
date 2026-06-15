# Local Setup

## Prerequisites

- .NET 8 SDK
- MySQL 8

## Database

Create a database and account, then update the `Monetra` connection string with
user secrets or environment configuration.

```powershell
dotnet user-secrets init --project src/Monetra.Web
dotnet user-secrets set "ConnectionStrings:Monetra" "server=localhost;port=3306;database=monetra;user=monetra;password=your-password" --project src/Monetra.Web
dotnet user-secrets set "Seed:AdminPassword" "use-a-strong-local-password" --project src/Monetra.Web
dotnet user-secrets set "Seed:SupportPassword" "use-a-different-strong-password" --project src/Monetra.Web
```

## Migrate and Run

```powershell
dotnet tool restore
dotnet restore Monetra.sln
dotnet tool run dotnet-ef database update --project src/Monetra.Infrastructure --startup-project src/Monetra.Web
dotnet run --project src/Monetra.Web
```

To create the initial roles, users, and sample records, set `Seed:Enabled` to
`true` temporarily and provide secure seed passwords outside tracked files.

For multi-instance production hosting, set `DataProtection:KeysPath` to a
durable shared location and protect access to that directory.
