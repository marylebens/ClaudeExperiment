using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.EntityFrameworkCore;
using CampusEventsHub.Data;
using CampusEventsHub.Models;

namespace CampusEventsHub.Pages;

public class IndexModel : PageModel
{
    private readonly ApplicationDbContext _context;

    public IndexModel(ApplicationDbContext context)
    {
        _context = context;
    }

    public List<Event> Events { get; set; } = new();
    public List<Event> FeaturedEvents { get; set; } = new();
    public string? SelectedCategory { get; set; }

    public async Task OnGetAsync(string? category)
    {
        SelectedCategory = category;

        var query = _context.Events
            .Include(e => e.RSVPs)
            .Where(e => e.EventDate >= DateTime.UtcNow)
            .AsQueryable();

        // Get featured events
        FeaturedEvents = await _context.Events
            .Include(e => e.RSVPs)
            .Where(e => e.IsFeatured && e.EventDate >= DateTime.UtcNow)
            .OrderBy(e => e.EventDate)
            .Take(3)
            .ToListAsync();

        // Filter by category if specified
        if (!string.IsNullOrEmpty(category))
        {
            query = query.Where(e => e.Category == category);
        }

        Events = await query
            .OrderBy(e => e.EventDate)
            .ToListAsync();
    }
}
