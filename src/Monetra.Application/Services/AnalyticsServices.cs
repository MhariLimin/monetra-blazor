using Monetra.Application.Abstractions;
using Monetra.Application.DTOs;
using Monetra.Domain.Enums;

namespace Monetra.Application.Services;

public sealed class DashboardService(IMonetraRepository repository) : IDashboardService
{
    public async Task<DashboardDto> GetAsync(CancellationToken cancellationToken = default)
    {
        var customers = await repository.SearchCustomersAsync(null, null, cancellationToken);
        var subscriptions = await repository.GetSubscriptionsAsync(null, null, cancellationToken);
        var invoices = await repository.GetInvoicesAsync(null, null, cancellationToken);
        var activities = await repository.GetRecentActivitiesAsync(6, cancellationToken);
        var active = subscriptions.Where(x => x.Status == SubscriptionStatus.Active).ToList();
        return new DashboardDto(
            active.Count,
            active.Sum(x => x.BillingCycle == BillingCycle.Yearly ? x.Amount / 12 : x.Amount),
            invoices.Count(x => x.Status is InvoiceStatus.Pending or InvoiceStatus.Overdue),
            customers.Count,
            invoices.OrderByDescending(x => x.CreatedAtUtc).Take(5).Select(x => new InvoiceDto(
                x.Id, x.Number, x.CustomerId, x.Customer.Name, x.SubscriptionId, x.Amount, x.Status, x.DueDate, x.PaidAtUtc)).ToList(),
            activities.Select(x => new ActivityDto(x.Action, x.Description, x.CreatedAtUtc)).ToList());
    }
}

public sealed class ReportingService(IMonetraRepository repository) : IReportingService
{
    public async Task<ReportsDto> GetAsync(CancellationToken cancellationToken = default)
    {
        var customers = await repository.SearchCustomersAsync(null, null, cancellationToken);
        var subscriptions = await repository.GetSubscriptionsAsync(null, null, cancellationToken);
        var invoices = await repository.GetInvoicesAsync(null, InvoiceStatus.Paid, cancellationToken);
        var revenue = invoices
            .Where(x => x.PaidAtUtc.HasValue)
            .GroupBy(x => new { x.PaidAtUtc!.Value.Year, x.PaidAtUtc.Value.Month })
            .OrderBy(x => x.Key.Year).ThenBy(x => x.Key.Month)
            .Select(x => new RevenuePointDto($"{x.Key.Year}-{x.Key.Month:00}", x.Sum(i => i.Amount)))
            .ToList();
        var subscriptionReport = subscriptions.GroupBy(x => x.Status)
            .Select(x => new SubscriptionReportDto(x.Key.ToString(), x.Count())).ToList();
        var growth = customers.GroupBy(x => new { x.CreatedAtUtc.Year, x.CreatedAtUtc.Month })
            .OrderBy(x => x.Key.Year).ThenBy(x => x.Key.Month)
            .Select(x => new CustomerGrowthPointDto($"{x.Key.Year}-{x.Key.Month:00}", x.Count())).ToList();
        return new ReportsDto(revenue, subscriptionReport, growth);
    }
}
