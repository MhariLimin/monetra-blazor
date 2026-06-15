using Monetra.Application.Abstractions;
using Monetra.Application.DTOs;
using Monetra.Domain.Entities;
using Monetra.Domain.Enums;

namespace Monetra.Application.Services;

public sealed class SubscriptionService(IMonetraRepository repository) : ISubscriptionService
{
    public async Task<IReadOnlyList<SubscriptionDto>> ListAsync(string? search, SubscriptionStatus? status, CancellationToken cancellationToken = default) =>
        (await repository.GetSubscriptionsAsync(search, status, cancellationToken)).Select(Map).ToList();

    public async Task<IReadOnlyList<SubscriptionHistoryDto>> HistoryAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var subscription = await repository.GetSubscriptionAsync(id, cancellationToken);
        return subscription?.History.OrderByDescending(x => x.CreatedAtUtc)
            .Select(x => new SubscriptionHistoryDto(x.PreviousStatus, x.NewStatus, x.ChangedBy, x.Notes, x.CreatedAtUtc))
            .ToList() ?? [];
    }

    public async Task<Guid> CreateAsync(CreateSubscriptionRequest request, string actor, CancellationToken cancellationToken = default)
    {
        _ = await repository.GetCustomerAsync(request.CustomerId, cancellationToken)
            ?? throw new InvalidOperationException("Customer was not found.");
        var subscription = new Subscription
        {
            CustomerId = request.CustomerId,
            PlanName = request.PlanName.Trim(),
            Amount = request.Amount,
            BillingCycle = request.BillingCycle,
            StartDate = request.StartDate,
            Status = SubscriptionStatus.Trial
        };
        await repository.AddAsync(subscription, cancellationToken);
        await RecordStatusAsync(subscription, null, SubscriptionStatus.Trial, actor, "Subscription created.", cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
        return subscription.Id;
    }

    public async Task ChangeStatusAsync(Guid id, SubscriptionStatus status, string actor, string? notes = null, CancellationToken cancellationToken = default)
    {
        var subscription = await repository.GetSubscriptionAsync(id, cancellationToken)
            ?? throw new InvalidOperationException("Subscription was not found.");
        var previous = subscription.Status;
        subscription.Status = status;
        subscription.EndDate = status == SubscriptionStatus.Cancelled ? DateOnly.FromDateTime(DateTime.UtcNow) : null;
        subscription.UpdatedAtUtc = DateTime.UtcNow;
        await RecordStatusAsync(subscription, previous, status, actor, notes, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
    }

    private async Task RecordStatusAsync(Subscription subscription, SubscriptionStatus? previous, SubscriptionStatus next, string actor, string? notes, CancellationToken cancellationToken)
    {
        await repository.AddAsync(new SubscriptionHistory
        {
            SubscriptionId = subscription.Id,
            PreviousStatus = previous,
            NewStatus = next,
            ChangedBy = actor,
            Notes = notes
        }, cancellationToken);
        await repository.AddAsync(new Activity
        {
            Action = $"subscription_{next.ToString().ToLowerInvariant()}",
            EntityType = nameof(Subscription),
            EntityId = subscription.Id,
            Description = $"Subscription {subscription.PlanName} changed to {next}.",
            PerformedBy = actor
        }, cancellationToken);
    }

    private static SubscriptionDto Map(Subscription subscription) => new(
        subscription.Id, subscription.CustomerId, subscription.Customer.Name, subscription.PlanName,
        subscription.Amount, subscription.BillingCycle, subscription.Status, subscription.StartDate, subscription.EndDate);
}
