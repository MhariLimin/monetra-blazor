using Microsoft.Extensions.DependencyInjection;
using Monetra.Application.Abstractions;
using Monetra.Application.Services;

namespace Monetra.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services) => services
        .AddScoped<ICustomerService, CustomerService>()
        .AddScoped<ISubscriptionService, SubscriptionService>()
        .AddScoped<IInvoiceService, InvoiceService>()
        .AddScoped<IDashboardService, DashboardService>()
        .AddScoped<IReportingService, ReportingService>();
}
