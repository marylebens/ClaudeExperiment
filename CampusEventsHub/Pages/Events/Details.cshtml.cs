using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.EntityFrameworkCore;
using CampusEventsHub.Data;
using CampusEventsHub.Models;

namespace CampusEventsHub.Pages.Events;

public class DetailsModel : PageModel
{
    private readonly ApplicationDbContext _context;

    public DetailsModel(ApplicationDbContext context)
    {
        _context = context;
    }

    public Event? Event { get; set; }
    public string? Message { get; set; }
    public bool IsSuccess { get; set; }

    public async Task<IActionResult> OnGetAsync(int id)
    {
        Event = await _context.Events
            .Include(e => e.RSVPs)
            .FirstOrDefaultAsync(e => e.Id == id);

        if (Event == null)
        {
            return NotFound();
        }

        return Page();
    }

    public async Task<IActionResult> OnPostAsync(int id, string name, string email, string? notes)
    {
        Event = await _context.Events
            .Include(e => e.RSVPs)
            .FirstOrDefaultAsync(e => e.Id == id);

        if (Event == null)
        {
            return NotFound();
        }

        // Check if already RSVP'd
        var existingRsvp = Event.RSVPs.FirstOrDefault(r => r.AttendeeEmail == email);
        if (existingRsvp != null)
        {
            Message = "You've already RSVP'd to this event!";
            IsSuccess = false;
            return Page();
        }

        // Check if event is full
        if (Event.MaxAttendees > 0 && Event.RSVPs.Count >= Event.MaxAttendees)
        {
            Message = "Sorry, this event is full!";
            IsSuccess = false;
            return Page();
        }

        // Create RSVP
        var rsvp = new RSVP
        {
            EventId = id,
            AttendeeName = name,
            AttendeeEmail = email,
            Notes = notes,
            RSVPDate = DateTime.UtcNow
        };

        _context.RSVPs.Add(rsvp);
        await _context.SaveChangesAsync();

        Message = "🎉 You're all set! See you there!";
        IsSuccess = true;

        // Refresh event data
        Event = await _context.Events
            .Include(e => e.RSVPs)
            .FirstOrDefaultAsync(e => e.Id == id);

        return Page();
    }
}
