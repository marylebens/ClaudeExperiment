using System.ComponentModel.DataAnnotations;

namespace CampusEventsHub.Models;

public class Event
{
    public int Id { get; set; }

    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(2000)]
    public string Description { get; set; } = string.Empty;

    [Required]
    public DateTime EventDate { get; set; }

    [StringLength(200)]
    public string? Location { get; set; }

    [Required]
    public string Category { get; set; } = "Other";

    [StringLength(100)]
    public string? Organizer { get; set; }

    public int MaxAttendees { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public bool IsFeatured { get; set; }

    // Navigation property
    public ICollection<RSVP> RSVPs { get; set; } = new List<RSVP>();

    // Computed property
    public int AttendeeCount => RSVPs?.Count ?? 0;
}
