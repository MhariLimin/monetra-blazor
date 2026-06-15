using System.ComponentModel.DataAnnotations;
using Monetra.Domain.Enums;

namespace Monetra.Application.DTOs;

public sealed record CustomerDto(
    Guid Id,
    string Name,
    string Email,
    string? Company,
    CustomerStatus Status,
    decimal MonthlyRecurringRevenue,
    DateTime CreatedAtUtc);

public sealed class SaveCustomerRequest
{
    [Required, StringLength(160)]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress, StringLength(256)]
    public string Email { get; set; } = string.Empty;

    [StringLength(160)]
    public string? Company { get; set; }

    public CustomerStatus Status { get; set; } = CustomerStatus.Lead;
}
