using Monetra.Domain.Enums;

namespace Monetra.Domain.Entities;

public sealed class SubscriptionHistory : EntityBase
{
    public Guid SubscriptionId { get; set; }
    public Subscription Subscription { get; set; } = null!;
    public SubscriptionStatus? PreviousStatus { get; set; }
    public SubscriptionStatus NewStatus { get; set; }
    public required string ChangedBy { get; set; }
    public string? Notes { get; set; }
}
