using System.ComponentModel.DataAnnotations;
using Monetra.Domain.Enums;

namespace Monetra.Application.DTOs;

public sealed record SubscriptionDto(
    Guid Id,
    Guid CustomerId,
    string CustomerName,
    string PlanName,
    decimal Amount,
    BillingCycle BillingCycle,
    SubscriptionStatus Status,
    DateOnly StartDate,
    DateOnly? EndDate);

public sealed record SubscriptionHistoryDto(
    SubscriptionStatus? PreviousStatus,
    SubscriptionStatus NewStatus,
    string ChangedBy,
    string? Notes,
    DateTime ChangedAtUtc);

public sealed class CreateSubscriptionRequest
{
    [Required]
    public Guid CustomerId { get; set; }

    [Required, StringLength(100)]
    public string PlanName { get; set; } = string.Empty;

    [Range(0.01, 99999999)]
    public decimal Amount { get; set; }

    public BillingCycle BillingCycle { get; set; } = BillingCycle.Monthly;
    public DateOnly StartDate { get; set; } = DateOnly.FromDateTime(DateTime.UtcNow);
}
