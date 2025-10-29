using System.ComponentModel.DataAnnotations;

namespace CampusEventsHub.Models;

public class RSVP
{
    public int Id { get; set; }

    public int EventId { get; set; }

    [Required]
    [StringLength(100)]
    public string AttendeeEmail { get; set; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string AttendeeName { get; set; } = string.Empty;

    public DateTime RSVPDate { get; set; } = DateTime.UtcNow;

    [StringLength(500)]
    public string? Notes { get; set; }

    // Navigation property
    public Event? Event { get; set; }
}
