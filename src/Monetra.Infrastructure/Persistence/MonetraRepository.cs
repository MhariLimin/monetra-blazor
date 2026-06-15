using Microsoft.EntityFrameworkCore;
using Monetra.Application.Abstractions;
using Monetra.Domain.Entities;
using Monetra.Domain.Enums;

namespace Monetra.Infrastructure.Persistence;

public sealed class MonetraRepository(MonetraDbContext dbContext) : IMonetraRepository
{
    public async Task<IReadOnlyList<Customer>> SearchCustomersAsync(string? search, CustomerStatus? status, CancellationToken cancellationToken = default)
    {
        var query = dbContext.Customers.Include(x => x.Subscriptions).AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(x => x.Name.Contains(term) || x.Email.Contains(term) || (x.Company != null && x.Company.Contains(term)));
        }
        if (status.HasValue)
        {
            query = query.Where(x => x.Status == status);
        }
        return await query.OrderBy(x => x.Name).ToListAsync(cancellationToken);
    }

    public Task<Customer?> GetCustomerAsync(Guid id, CancellationToken cancellationToken = default) =>
        dbContext.Customers.Include(x => x.Subscriptions).FirstOrDefaultAsync(x => x.Id == id, cancellationToken);

    public async Task<IReadOnlyList<Subscription>> GetSubscriptionsAsync(string? search, SubscriptionStatus? status, CancellationToken cancellationToken = default)
    {
        var query = dbContext.Subscriptions.Include(x => x.Customer).Include(x => x.History).AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(x => x.Customer.Name.Contains(term) || x.PlanName.Contains(term));
        }
        if (status.HasValue)
        {
            query = query.Where(x => x.Status == status);
        }
        return await query.OrderByDescending(x => x.CreatedAtUtc).ToListAsync(cancellationToken);
    }

    public Task<Subscription?> GetSubscriptionAsync(Guid id, CancellationToken cancellationToken = default) =>
        dbContext.Subscriptions.Include(x => x.Customer).Include(x => x.History)
            .FirstOrDefaultAsync(x => x.Id == id, cancellationToken);

    public async Task<IReadOnlyList<Invoice>> GetInvoicesAsync(string? search, InvoiceStatus? status, CancellationToken cancellationToken = default)
    {
        var query = dbContext.Invoices.Include(x => x.Customer).Include(x => x.Payments).AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(x => x.Number.Contains(term) || x.Customer.Name.Contains(term));
        }
        if (status.HasValue)
        {
            query = query.Where(x => x.Status == status);
        }
        return await query.OrderByDescending(x => x.CreatedAtUtc).ToListAsync(cancellationToken);
    }

    public Task<Invoice?> GetInvoiceAsync(Guid id, CancellationToken cancellationToken = default) =>
        dbContext.Invoices.Include(x => x.Customer).Include(x => x.Payments)
            .FirstOrDefaultAsync(x => x.Id == id, cancellationToken);

    public async Task<IReadOnlyList<Activity>> GetRecentActivitiesAsync(int count, CancellationToken cancellationToken = default) =>
        await dbContext.Activities.OrderByDescending(x => x.CreatedAtUtc).Take(count).ToListAsync(cancellationToken);

    public async Task AddAsync<T>(T entity, CancellationToken cancellationToken = default) where T : EntityBase =>
        await dbContext.Set<T>().AddAsync(entity, cancellationToken);

    public Task SaveChangesAsync(CancellationToken cancellationToken = default) =>
        dbContext.SaveChangesAsync(cancellationToken);
}
