using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CampusEventsHub.Data;
using CampusEventsHub.Models;

namespace CampusEventsHub.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EventsController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<EventsController> _logger;

    public EventsController(ApplicationDbContext context, ILogger<EventsController> logger)
    {
        _context = context;
        _logger = logger;
    }

    // GET: api/Events
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Event>>> GetEvents(
        [FromQuery] string? category = null,
        [FromQuery] bool? featured = null,
        [FromQuery] DateTime? fromDate = null)
    {
        var query = _context.Events.Include(e => e.RSVPs).AsQueryable();

        if (!string.IsNullOrEmpty(category))
        {
            query = query.Where(e => e.Category == category);
        }

        if (featured.HasValue)
        {
            query = query.Where(e => e.IsFeatured == featured.Value);
        }

        if (fromDate.HasValue)
        {
            query = query.Where(e => e.EventDate >= fromDate.Value);
        }

        var events = await query.OrderBy(e => e.EventDate).ToListAsync();
        return Ok(events);
    }

    // GET: api/Events/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Event>> GetEvent(int id)
    {
        var @event = await _context.Events
            .Include(e => e.RSVPs)
            .FirstOrDefaultAsync(e => e.Id == id);

        if (@event == null)
        {
            return NotFound(new { message = "Event not found" });
        }

        return Ok(@event);
    }

    // POST: api/Events
    [HttpPost]
    public async Task<ActionResult<Event>> CreateEvent(Event @event)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        @event.CreatedAt = DateTime.UtcNow;
        _context.Events.Add(@event);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetEvent), new { id = @event.Id }, @event);
    }

    // PUT: api/Events/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateEvent(int id, Event @event)
    {
        if (id != @event.Id)
        {
            return BadRequest(new { message = "ID mismatch" });
        }

        _context.Entry(@event).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!EventExists(id))
            {
                return NotFound(new { message = "Event not found" });
            }
            throw;
        }

        return NoContent();
    }

    // DELETE: api/Events/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteEvent(int id)
    {
        var @event = await _context.Events.FindAsync(id);
        if (@event == null)
        {
            return NotFound(new { message = "Event not found" });
        }

        _context.Events.Remove(@event);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // GET: api/Events/categories
    [HttpGet("categories")]
    public ActionResult<IEnumerable<string>> GetCategories()
    {
        var categories = new[] { "Social", "Academic", "Sports", "Food", "Arts", "Career", "Other" };
        return Ok(categories);
    }

    // GET: api/Events/upcoming
    [HttpGet("upcoming")]
    public async Task<ActionResult<IEnumerable<Event>>> GetUpcomingEvents([FromQuery] int limit = 10)
    {
        var events = await _context.Events
            .Include(e => e.RSVPs)
            .Where(e => e.EventDate >= DateTime.UtcNow)
            .OrderBy(e => e.EventDate)
            .Take(limit)
            .ToListAsync();

        return Ok(events);
    }

    private bool EventExists(int id)
    {
        return _context.Events.Any(e => e.Id == id);
    }
}
