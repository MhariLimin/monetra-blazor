using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Monetra.Domain.Entities;
using Monetra.Infrastructure.Identity;

namespace Monetra.Infrastructure.Persistence;

public sealed class MonetraDbContext(DbContextOptions<MonetraDbContext> options)
    : IdentityDbContext<ApplicationUser>(options)
{
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Subscription> Subscriptions => Set<Subscription>();
    public DbSet<SubscriptionHistory> SubscriptionHistory => Set<SubscriptionHistory>();
    public DbSet<Invoice> Invoices => Set<Invoice>();
    public DbSet<Payment> Payments => Set<Payment>();
    public DbSet<Activity> Activities => Set<Activity>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<ApplicationUser>(entity =>
        {
            entity.Property(x => x.DisplayName).HasMaxLength(160);
        });

        builder.Entity<Customer>(entity =>
        {
            entity.Property(x => x.Name).HasMaxLength(160).IsRequired();
            entity.Property(x => x.Email).HasMaxLength(256).IsRequired();
            entity.Property(x => x.Company).HasMaxLength(160);
            entity.Property(x => x.Status).HasConversion<string>().HasMaxLength(30);
            entity.HasIndex(x => x.Email).IsUnique();
        });

        builder.Entity<Subscription>(entity =>
        {
            entity.Property(x => x.PlanName).HasMaxLength(100).IsRequired();
            entity.Property(x => x.Amount).HasPrecision(18, 2);
            entity.Property(x => x.Status).HasConversion<string>().HasMaxLength(30);
            entity.Property(x => x.BillingCycle).HasConversion<string>().HasMaxLength(30);
            entity.HasOne(x => x.Customer).WithMany(x => x.Subscriptions)
                .HasForeignKey(x => x.CustomerId).OnDelete(DeleteBehavior.Restrict);
        });

        builder.Entity<SubscriptionHistory>(entity =>
        {
            entity.Property(x => x.PreviousStatus).HasConversion<string>().HasMaxLength(30);
            entity.Property(x => x.NewStatus).HasConversion<string>().HasMaxLength(30);
            entity.Property(x => x.ChangedBy).HasMaxLength(256).IsRequired();
            entity.Property(x => x.Notes).HasMaxLength(500);
            entity.HasOne(x => x.Subscription).WithMany(x => x.History)
                .HasForeignKey(x => x.SubscriptionId).OnDelete(DeleteBehavior.Cascade);
        });

        builder.Entity<Invoice>(entity =>
        {
            entity.Property(x => x.Number).HasMaxLength(40).IsRequired();
            entity.Property(x => x.Amount).HasPrecision(18, 2);
            entity.Property(x => x.Status).HasConversion<string>().HasMaxLength(30);
            entity.HasIndex(x => x.Number).IsUnique();
            entity.HasOne(x => x.Customer).WithMany(x => x.Invoices)
                .HasForeignKey(x => x.CustomerId).OnDelete(DeleteBehavior.Restrict);
            entity.HasOne(x => x.Subscription).WithMany(x => x.Invoices)
                .HasForeignKey(x => x.SubscriptionId).OnDelete(DeleteBehavior.SetNull);
        });

        builder.Entity<Payment>(entity =>
        {
            entity.Property(x => x.Amount).HasPrecision(18, 2);
            entity.Property(x => x.Method).HasMaxLength(80).IsRequired();
            entity.Property(x => x.Reference).HasMaxLength(160);
            entity.Property(x => x.RecordedBy).HasMaxLength(256).IsRequired();
            entity.HasOne(x => x.Invoice).WithMany(x => x.Payments)
                .HasForeignKey(x => x.InvoiceId).OnDelete(DeleteBehavior.Cascade);
        });

        builder.Entity<Activity>(entity =>
        {
            entity.Property(x => x.Action).HasMaxLength(80).IsRequired();
            entity.Property(x => x.EntityType).HasMaxLength(80).IsRequired();
            entity.Property(x => x.Description).HasMaxLength(500).IsRequired();
            entity.Property(x => x.PerformedBy).HasMaxLength(256).IsRequired();
        });
    }
}
