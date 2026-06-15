namespace Monetra.Domain.Entities;

public sealed class Payment : EntityBase
{
    public Guid InvoiceId { get; set; }
    public Invoice Invoice { get; set; } = null!;
    public decimal Amount { get; set; }
    public DateTime PaidAtUtc { get; set; } = DateTime.UtcNow;
    public required string Method { get; set; }
    public string? Reference { get; set; }
    public required string RecordedBy { get; set; }
}
