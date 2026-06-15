using Monetra.Domain.Enums;

namespace Monetra.Domain.Entities;

public sealed class Subscription : EntityBase
{
    public Guid CustomerId { get; set; }
    public Customer Customer { get; set; } = null!;
    public required string PlanName { get; set; }
    public decimal Amount { get; set; }
    public BillingCycle BillingCycle { get; set; } = BillingCycle.Monthly;
    public SubscriptionStatus Status { get; set; } = SubscriptionStatus.Trial;
    public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }
    public ICollection<SubscriptionHistory> History { get; set; } = [];
    public ICollection<Invoice> Invoices { get; set; } = [];
}
