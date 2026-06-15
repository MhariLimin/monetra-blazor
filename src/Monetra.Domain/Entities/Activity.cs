namespace Monetra.Domain.Entities;

public sealed class Activity : EntityBase
{
    public required string Action { get; set; }
    public required string EntityType { get; set; }
    public Guid? EntityId { get; set; }
    public required string Description { get; set; }
    public required string PerformedBy { get; set; }
}
