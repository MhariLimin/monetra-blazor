using Monetra.Application.Abstractions;
using Monetra.Application.DTOs;
using Monetra.Domain.Entities;
using Monetra.Domain.Enums;

namespace Monetra.Application.Services;

public sealed class InvoiceService(IMonetraRepository repository) : IInvoiceService
{
    public async Task<IReadOnlyList<InvoiceDto>> ListAsync(string? search, InvoiceStatus? status, CancellationToken cancellationToken = default) =>
        (await repository.GetInvoicesAsync(search, status, cancellationToken)).Select(Map).ToList();

    public async Task<IReadOnlyList<PaymentDto>> PaymentHistoryAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var invoice = await repository.GetInvoiceAsync(id, cancellationToken);
        return invoice?.Payments.OrderByDescending(x => x.PaidAtUtc)
            .Select(x => new PaymentDto(x.Amount, x.PaidAtUtc, x.Method, x.Reference, x.RecordedBy)).ToList() ?? [];
    }

    public async Task<Guid> GenerateAsync(GenerateInvoiceRequest request, string actor, CancellationToken cancellationToken = default)
    {
        _ = await repository.GetCustomerAsync(request.CustomerId, cancellationToken)
            ?? throw new InvalidOperationException("Customer was not found.");
        if (request.SubscriptionId.HasValue)
        {
            var subscription = await repository.GetSubscriptionAsync(request.SubscriptionId.Value, cancellationToken)
                ?? throw new InvalidOperationException("Subscription was not found.");
            if (subscription.CustomerId != request.CustomerId)
            {
                throw new InvalidOperationException("The subscription does not belong to the selected customer.");
            }
        }
        var invoice = new Invoice
        {
            Number = $"INV-{DateTime.UtcNow:yyyyMMdd}-{Random.Shared.Next(1000, 9999)}",
            CustomerId = request.CustomerId,
            SubscriptionId = request.SubscriptionId,
            Amount = request.Amount,
            DueDate = request.DueDate,
            Status = InvoiceStatus.Pending
        };
        await repository.AddAsync(invoice, cancellationToken);
        await repository.AddAsync(new Activity
        {
            Action = "invoice_generated",
            EntityType = nameof(Invoice),
            EntityId = invoice.Id,
            Description = $"Invoice {invoice.Number} was generated.",
            PerformedBy = actor
        }, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
        return invoice.Id;
    }

    public async Task MarkPaidAsync(Guid id, string actor, string method = "Manual", string? reference = null, CancellationToken cancellationToken = default)
    {
        var invoice = await repository.GetInvoiceAsync(id, cancellationToken)
            ?? throw new InvalidOperationException("Invoice was not found.");
        if (invoice.Status == InvoiceStatus.Paid)
        {
            return;
        }
        invoice.Status = InvoiceStatus.Paid;
        invoice.PaidAtUtc = DateTime.UtcNow;
        invoice.UpdatedAtUtc = DateTime.UtcNow;
        await repository.AddAsync(new Payment
        {
            InvoiceId = invoice.Id,
            Amount = invoice.Amount,
            Method = method,
            Reference = reference,
            RecordedBy = actor
        }, cancellationToken);
        await repository.AddAsync(new Activity
        {
            Action = "payment_received",
            EntityType = nameof(Invoice),
            EntityId = invoice.Id,
            Description = $"Payment received for {invoice.Number}.",
            PerformedBy = actor
        }, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
    }

    private static InvoiceDto Map(Invoice invoice) => new(
        invoice.Id, invoice.Number, invoice.CustomerId, invoice.Customer.Name, invoice.SubscriptionId,
        invoice.Amount, invoice.Status, invoice.DueDate, invoice.PaidAtUtc);
}
