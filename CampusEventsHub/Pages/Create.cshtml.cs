using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using CampusEventsHub.Data;
using CampusEventsHub.Models;

namespace CampusEventsHub.Pages;

public class CreateModel : PageModel
{
    private readonly ApplicationDbContext _context;

    public CreateModel(ApplicationDbContext context)
    {
        _context = context;
    }

    public string? Message { get; set; }
    public bool IsSuccess { get; set; }

    public void OnGet()
    {
    }

    public async Task<IActionResult> OnPostAsync(
        string title,
        string description,
        string eventDate,
        string eventTime,
        string location,
        string category,
        int maxAttendees,
        string? organizer,
        bool isFeatured = false)
    {
        try
        {
            // Combine date and time
            var dateOnly = DateTime.Parse(eventDate);
            var timeOnly = TimeSpan.Parse(eventTime);
            var eventDateTime = dateOnly.Add(timeOnly);

            var newEvent = new Event
            {
                Title = title,
                Description = description,
                EventDate = eventDateTime,
                Location = location,
                Category = category,
                MaxAttendees = maxAttendees,
                Organizer = organizer,
                IsFeatured = isFeatured,
                CreatedAt = DateTime.UtcNow
            };

            _context.Events.Add(newEvent);
            await _context.SaveChangesAsync();

            return RedirectToPage("/Events/Details", new { id = newEvent.Id });
        }
        catch (Exception ex)
        {
            Message = $"Error creating event: {ex.Message}";
            IsSuccess = false;
            return Page();
        }
    }
}
