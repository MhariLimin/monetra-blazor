using System.ComponentModel.DataAnnotations;
using Monetra.Domain.Enums;

namespace Monetra.Application.DTOs;

public sealed record InvoiceDto(
    Guid Id,
    string Number,
    Guid CustomerId,
    string CustomerName,
    Guid? SubscriptionId,
    decimal Amount,
    InvoiceStatus Status,
    DateOnly DueDate,
    DateTime? PaidAtUtc);

public sealed record PaymentDto(
    decimal Amount,
    DateTime PaidAtUtc,
    string Method,
    string? Reference,
    string RecordedBy);

public sealed class GenerateInvoiceRequest
{
    [Required]
    public Guid CustomerId { get; set; }

    public Guid? SubscriptionId { get; set; }

    [Range(0.01, 99999999)]
    public decimal Amount { get; set; }

    public DateOnly DueDate { get; set; } = DateOnly.FromDateTime(DateTime.UtcNow.AddDays(30));
}
