using Monetra.Application.Abstractions;
using Monetra.Application.DTOs;
using Monetra.Domain.Entities;
using Monetra.Domain.Enums;

namespace Monetra.Application.Services;

public sealed class CustomerService(IMonetraRepository repository) : ICustomerService
{
    public async Task<IReadOnlyList<CustomerDto>> SearchAsync(string? search, CustomerStatus? status, CancellationToken cancellationToken = default) =>
        (await repository.SearchCustomersAsync(search, status, cancellationToken)).Select(Map).ToList();

    public async Task<CustomerDto?> GetAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var customer = await repository.GetCustomerAsync(id, cancellationToken);
        return customer is null ? null : Map(customer);
    }

    public async Task<Guid> CreateAsync(SaveCustomerRequest request, string actor, CancellationToken cancellationToken = default)
    {
        var customer = new Customer
        {
            Name = request.Name.Trim(),
            Email = request.Email.Trim(),
            Company = request.Company?.Trim(),
            Status = request.Status
        };
        await repository.AddAsync(customer, cancellationToken);
        await repository.AddAsync(new Activity
        {
            Action = "customer_created",
            EntityType = nameof(Customer),
            EntityId = customer.Id,
            Description = $"Customer {customer.Name} was created.",
            PerformedBy = actor
        }, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
        return customer.Id;
    }

    public async Task UpdateAsync(Guid id, SaveCustomerRequest request, string actor, CancellationToken cancellationToken = default)
    {
        var customer = await repository.GetCustomerAsync(id, cancellationToken)
            ?? throw new InvalidOperationException("Customer was not found.");
        customer.Name = request.Name.Trim();
        customer.Email = request.Email.Trim();
        customer.Company = request.Company?.Trim();
        customer.Status = request.Status;
        customer.UpdatedAtUtc = DateTime.UtcNow;
        await repository.AddAsync(new Activity
        {
            Action = "customer_updated",
            EntityType = nameof(Customer),
            EntityId = customer.Id,
            Description = $"Customer {customer.Name} was updated.",
            PerformedBy = actor
        }, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
    }

    private static CustomerDto Map(Customer customer) => new(
        customer.Id,
        customer.Name,
        customer.Email,
        customer.Company,
        customer.Status,
        customer.Subscriptions.Where(x => x.Status == SubscriptionStatus.Active)
            .Sum(x => x.BillingCycle == BillingCycle.Yearly ? x.Amount / 12 : x.Amount),
        customer.CreatedAtUtc);
}
