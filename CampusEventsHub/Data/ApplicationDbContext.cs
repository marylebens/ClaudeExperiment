using Microsoft.EntityFrameworkCore;
using CampusEventsHub.Models;

namespace CampusEventsHub.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Event> Events { get; set; } = null!;
    public DbSet<RSVP> RSVPs { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configure relationships
        modelBuilder.Entity<RSVP>()
            .HasOne(r => r.Event)
            .WithMany(e => e.RSVPs)
            .HasForeignKey(r => r.EventId)
            .OnDelete(DeleteBehavior.Cascade);

        // Seed some initial data
        modelBuilder.Entity<Event>().HasData(
            new Event
            {
                Id = 1,
                Title = "Welcome Week Kickoff Party",
                Description = "Start the semester right! Join us for music, food, and fun. Meet new friends and reconnect with old ones.",
                EventDate = DateTime.UtcNow.AddDays(7),
                Location = "Student Union Ballroom",
                Category = "Social",
                Organizer = "Student Activities Board",
                MaxAttendees = 200,
                IsFeatured = true,
                CreatedAt = DateTime.UtcNow
            },
            new Event
            {
                Id = 2,
                Title = "CS Study Group - Data Structures",
                Description = "Weekly study session for CS 201. Bring your questions and let's tackle those algorithms together!",
                EventDate = DateTime.UtcNow.AddDays(3),
                Location = "Library Room 305",
                Category = "Academic",
                Organizer = "CS Department",
                MaxAttendees = 30,
                IsFeatured = false,
                CreatedAt = DateTime.UtcNow
            },
            new Event
            {
                Id = 3,
                Title = "Midnight Basketball Tournament",
                Description = "3v3 basketball tournament starting at midnight! Prizes for winners. All skill levels welcome.",
                EventDate = DateTime.UtcNow.AddDays(5),
                Location = "Recreation Center Court 1",
                Category = "Sports",
                Organizer = "Intramural Sports",
                MaxAttendees = 48,
                IsFeatured = true,
                CreatedAt = DateTime.UtcNow
            },
            new Event
            {
                Id = 4,
                Title = "Free Pizza Fridays",
                Description = "Free pizza in the quad every Friday! First come, first served. Various toppings available.",
                EventDate = DateTime.UtcNow.AddDays(2),
                Location = "Main Quad",
                Category = "Food",
                Organizer = "Student Government",
                MaxAttendees = 150,
                IsFeatured = false,
                CreatedAt = DateTime.UtcNow
            },
            new Event
            {
                Id = 5,
                Title = "Open Mic Night",
                Description = "Show off your talent! Poetry, music, comedy - all performances welcome. Sign up at the door.",
                EventDate = DateTime.UtcNow.AddDays(10),
                Location = "Campus Coffee House",
                Category = "Arts",
                Organizer = "Arts & Culture Club",
                MaxAttendees = 75,
                IsFeatured = true,
                CreatedAt = DateTime.UtcNow
            }
        );
    }
}
