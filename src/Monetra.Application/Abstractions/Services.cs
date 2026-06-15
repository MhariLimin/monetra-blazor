using Monetra.Application.DTOs;
using Monetra.Domain.Enums;

namespace Monetra.Application.Abstractions;

public interface ICustomerService
{
    Task<IReadOnlyList<CustomerDto>> SearchAsync(string? search, CustomerStatus? status, CancellationToken cancellationToken = default);
    Task<CustomerDto?> GetAsync(Guid id, CancellationToken cancellationToken = default);
    Task<Guid> CreateAsync(SaveCustomerRequest request, string actor, CancellationToken cancellationToken = default);
    Task UpdateAsync(Guid id, SaveCustomerRequest request, string actor, CancellationToken cancellationToken = default);
}

public interface ISubscriptionService
{
    Task<IReadOnlyList<SubscriptionDto>> ListAsync(string? search, SubscriptionStatus? status, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<SubscriptionHistoryDto>> HistoryAsync(Guid id, CancellationToken cancellationToken = default);
    Task<Guid> CreateAsync(CreateSubscriptionRequest request, string actor, CancellationToken cancellationToken = default);
    Task ChangeStatusAsync(Guid id, SubscriptionStatus status, string actor, string? notes = null, CancellationToken cancellationToken = default);
}

public interface IInvoiceService
{
    Task<IReadOnlyList<InvoiceDto>> ListAsync(string? search, InvoiceStatus? status, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<PaymentDto>> PaymentHistoryAsync(Guid id, CancellationToken cancellationToken = default);
    Task<Guid> GenerateAsync(GenerateInvoiceRequest request, string actor, CancellationToken cancellationToken = default);
    Task MarkPaidAsync(Guid id, string actor, string method = "Manual", string? reference = null, CancellationToken cancellationToken = default);
}

public interface IDashboardService
{
    Task<DashboardDto> GetAsync(CancellationToken cancellationToken = default);
}

public interface IReportingService
{
    Task<ReportsDto> GetAsync(CancellationToken cancellationToken = default);
}
