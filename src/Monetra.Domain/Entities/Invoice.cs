using Monetra.Domain.Enums;

namespace Monetra.Domain.Entities;

public sealed class Invoice : EntityBase
{
    public required string Number { get; set; }
    public Guid CustomerId { get; set; }
    public Customer Customer { get; set; } = null!;
    public Guid? SubscriptionId { get; set; }
    public Subscription? Subscription { get; set; }
    public decimal Amount { get; set; }
    public InvoiceStatus Status { get; set; } = InvoiceStatus.Draft;
    public DateOnly DueDate { get; set; }
    public DateTime? PaidAtUtc { get; set; }
    public ICollection<Payment> Payments { get; set; } = [];
}
