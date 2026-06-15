using Monetra.Domain.Entities;
using Monetra.Domain.Enums;

namespace Monetra.Application.Abstractions;

public interface IMonetraRepository
{
    Task<IReadOnlyList<Customer>> SearchCustomersAsync(string? search, CustomerStatus? status, CancellationToken cancellationToken = default);
    Task<Customer?> GetCustomerAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Subscription>> GetSubscriptionsAsync(string? search, SubscriptionStatus? status, CancellationToken cancellationToken = default);
    Task<Subscription?> GetSubscriptionAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Invoice>> GetInvoicesAsync(string? search, InvoiceStatus? status, CancellationToken cancellationToken = default);
    Task<Invoice?> GetInvoiceAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Activity>> GetRecentActivitiesAsync(int count, CancellationToken cancellationToken = default);
    Task AddAsync<T>(T entity, CancellationToken cancellationToken = default) where T : EntityBase;
    Task SaveChangesAsync(CancellationToken cancellationToken = default);
}
