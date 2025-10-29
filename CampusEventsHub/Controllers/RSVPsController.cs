using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CampusEventsHub.Data;
using CampusEventsHub.Models;

namespace CampusEventsHub.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RSVPsController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<RSVPsController> _logger;

    public RSVPsController(ApplicationDbContext context, ILogger<RSVPsController> logger)
    {
        _context = context;
        _logger = logger;
    }

    // GET: api/RSVPs
    [HttpGet]
    public async Task<ActionResult<IEnumerable<RSVP>>> GetRSVPs([FromQuery] int? eventId = null)
    {
        var query = _context.RSVPs.Include(r => r.Event).AsQueryable();

        if (eventId.HasValue)
        {
            query = query.Where(r => r.EventId == eventId.Value);
        }

        var rsvps = await query.OrderByDescending(r => r.RSVPDate).ToListAsync();
        return Ok(rsvps);
    }

    // GET: api/RSVPs/5
    [HttpGet("{id}")]
    public async Task<ActionResult<RSVP>> GetRSVP(int id)
    {
        var rsvp = await _context.RSVPs
            .Include(r => r.Event)
            .FirstOrDefaultAsync(r => r.Id == id);

        if (rsvp == null)
        {
            return NotFound(new { message = "RSVP not found" });
        }

        return Ok(rsvp);
    }

    // POST: api/RSVPs
    [HttpPost]
    public async Task<ActionResult<RSVP>> CreateRSVP(RSVP rsvp)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        // Check if event exists
        var eventExists = await _context.Events.AnyAsync(e => e.Id == rsvp.EventId);
        if (!eventExists)
        {
            return BadRequest(new { message = "Event does not exist" });
        }

        // Check if event is full
        var @event = await _context.Events
            .Include(e => e.RSVPs)
            .FirstOrDefaultAsync(e => e.Id == rsvp.EventId);

        if (@event != null && @event.MaxAttendees > 0 && @event.RSVPs.Count >= @event.MaxAttendees)
        {
            return BadRequest(new { message = "Event is full" });
        }

        // Check for duplicate RSVP
        var existingRSVP = await _context.RSVPs
            .FirstOrDefaultAsync(r => r.EventId == rsvp.EventId && r.AttendeeEmail == rsvp.AttendeeEmail);

        if (existingRSVP != null)
        {
            return BadRequest(new { message = "You have already RSVP'd to this event" });
        }

        rsvp.RSVPDate = DateTime.UtcNow;
        _context.RSVPs.Add(rsvp);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetRSVP), new { id = rsvp.Id }, rsvp);
    }

    // DELETE: api/RSVPs/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteRSVP(int id)
    {
        var rsvp = await _context.RSVPs.FindAsync(id);
        if (rsvp == null)
        {
            return NotFound(new { message = "RSVP not found" });
        }

        _context.RSVPs.Remove(rsvp);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/RSVPs/cancel
    [HttpDelete("cancel")]
    public async Task<IActionResult> CancelRSVP([FromQuery] int eventId, [FromQuery] string email)
    {
        var rsvp = await _context.RSVPs
            .FirstOrDefaultAsync(r => r.EventId == eventId && r.AttendeeEmail == email);

        if (rsvp == null)
        {
            return NotFound(new { message = "RSVP not found" });
        }

        _context.RSVPs.Remove(rsvp);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
