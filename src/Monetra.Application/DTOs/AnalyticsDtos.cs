namespace Monetra.Application.DTOs;

public sealed record DashboardDto(
    int ActiveSubscriptions,
    decimal MonthlyRevenue,
    int PendingInvoices,
    int TotalCustomers,
    IReadOnlyList<InvoiceDto> RecentInvoices,
    IReadOnlyList<ActivityDto> RecentActivities);

public sealed record ActivityDto(string Action, string Description, DateTime CreatedAtUtc);
public sealed record RevenuePointDto(string Period, decimal Revenue);
public sealed record SubscriptionReportDto(string Status, int Count);
public sealed record CustomerGrowthPointDto(string Period, int Customers);

public sealed record ReportsDto(
    IReadOnlyList<RevenuePointDto> Revenue,
    IReadOnlyList<SubscriptionReportDto> Subscriptions,
    IReadOnlyList<CustomerGrowthPointDto> CustomerGrowth);
