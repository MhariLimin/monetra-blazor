using Monetra.Domain.Enums;

namespace Monetra.Domain.Entities;

public sealed class Customer : EntityBase
{
    public required string Name { get; set; }
    public required string Email { get; set; }
    public string? Company { get; set; }
    public CustomerStatus Status { get; set; } = CustomerStatus.Lead;
    public ICollection<Subscription> Subscriptions { get; set; } = [];
    public ICollection<Invoice> Invoices { get; set; } = [];
}
