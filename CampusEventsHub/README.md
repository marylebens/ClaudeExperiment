# 🎓 Campus Events Hub

A fun and interactive web application for college students to discover, create, and RSVP to campus events! Built with ASP.NET Core, Razor Pages, and SQLite.

## ✨ Features

### For Students
- 📅 **Browse Events**: Discover upcoming campus events by category (Social, Academic, Sports, Food, Arts, Career)
- ✨ **Featured Events**: See highlighted events on the homepage
- 🎉 **Easy RSVP**: Quick registration for events with name and email
- 👥 **See Who's Going**: View other attendees for each event
- 📱 **Responsive Design**: Works great on mobile and desktop

### For Organizers
- ➕ **Create Events**: Post new events with details, location, and capacity
- 🎯 **Categories**: Organize events by type
- 📊 **Track Attendance**: See RSVP counts in real-time
- ⭐ **Feature Events**: Mark important events as featured

### Public API
- 🔌 **RESTful API**: Full API access for building apps and integrations
- 📚 **Swagger Documentation**: Interactive API docs at `/api`
- 🌐 **JSON Responses**: Easy to consume data format

## 🚀 Getting Started

### Prerequisites
- [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd CampusEventsHub
   ```

2. **Restore dependencies**
   ```bash
   dotnet restore
   ```

3. **Run the application**
   ```bash
   dotnet run
   ```

4. **Open your browser**
   - Web UI: https://localhost:5001 or http://localhost:5000
   - API Docs: https://localhost:5001/api

The SQLite database will be created automatically on first run with sample data!

## 🗄️ Database

The application uses **SQLite** for data storage. The database file (`campusevents.db`) is created automatically in the project root.

### Schema

**Events Table**
- Id (Primary Key)
- Title
- Description
- EventDate
- Location
- Category
- Organizer
- MaxAttendees
- IsFeatured
- CreatedAt

**RSVPs Table**
- Id (Primary Key)
- EventId (Foreign Key)
- AttendeeName
- AttendeeEmail
- Notes
- RSVPDate

## 🔌 API Endpoints

### Events

**GET /api/events**
Get all events with optional filters
- Query params: `category`, `featured`, `fromDate`

**GET /api/events/{id}**
Get a specific event by ID

**POST /api/events**
Create a new event
```json
{
  "title": "Study Group",
  "description": "Let's study together!",
  "eventDate": "2024-03-20T18:00:00",
  "location": "Library",
  "category": "Academic",
  "organizer": "CS Club",
  "maxAttendees": 30,
  "isFeatured": false
}
```

**PUT /api/events/{id}**
Update an event

**DELETE /api/events/{id}**
Delete an event

**GET /api/events/categories**
Get list of available categories

**GET /api/events/upcoming?limit=10**
Get upcoming events (default: 10)

### RSVPs

**GET /api/rsvps?eventId={id}**
Get all RSVPs for an event

**POST /api/rsvps**
Create a new RSVP
```json
{
  "eventId": 1,
  "attendeeName": "John Doe",
  "attendeeEmail": "john@college.edu",
  "notes": "Looking forward to it!"
}
```

**DELETE /api/rsvps/{id}**
Delete an RSVP

**DELETE /api/rsvps/cancel?eventId={id}&email={email}**
Cancel RSVP by email

## 🎨 Screenshots

### Homepage
Beautiful gradient background with event cards showing:
- Event title and category
- Date, time, and location
- Current attendance count
- Featured event highlights

### Event Details
- Complete event information
- RSVP form
- List of attendees
- Real-time capacity tracking

### Create Event
- Simple, intuitive form
- Category selection
- Date and time picker
- Capacity management

## 🛠️ Tech Stack

- **Backend**: ASP.NET Core 8.0
- **Frontend**: Razor Pages, HTML5, CSS3
- **Database**: SQLite with Entity Framework Core
- **API**: RESTful API with Swagger/OpenAPI
- **Architecture**: MVC pattern with Razor Pages

## 📦 Project Structure

```
CampusEventsHub/
├── Controllers/          # API Controllers
│   ├── EventsController.cs
│   └── RSVPsController.cs
├── Data/                # Database Context
│   └── ApplicationDbContext.cs
├── Models/              # Data Models
│   ├── Event.cs
│   └── RSVP.cs
├── Pages/               # Razor Pages
│   ├── Index.cshtml
│   ├── Create.cshtml
│   ├── Events/
│   │   └── Details.cshtml
│   └── Shared/
│       └── _Layout.cshtml
├── wwwroot/            # Static Files
│   └── css/
│       └── site.css
├── Program.cs          # Application Entry Point
└── appsettings.json    # Configuration
```

## 🎯 Sample Data

The application includes 5 pre-seeded events:
1. Welcome Week Kickoff Party (Social)
2. CS Study Group - Data Structures (Academic)
3. Midnight Basketball Tournament (Sports)
4. Free Pizza Fridays (Food)
5. Open Mic Night (Arts)

## 🔧 Development

### Adding New Features

1. **Add a new page**: Create `.cshtml` and `.cshtml.cs` files in `Pages/`
2. **Add API endpoint**: Create or extend controllers in `Controllers/`
3. **Modify database**: Update models in `Models/` and `ApplicationDbContext.cs`

### Running in Development Mode
```bash
dotnet watch run
```
This enables hot reload for rapid development.

## 🌟 Future Enhancements

Potential features to add:
- User authentication and profiles
- Event comments and ratings
- Image uploads for events
- Calendar integration
- Email notifications
- Event search functionality
- Social sharing
- Event check-in system
- Analytics dashboard

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and use this project for your campus!

## 💡 Tips for Students

- Use the API to build mobile apps or chatbots
- Integrate with campus calendar systems
- Add push notifications for event reminders
- Build analytics to see trending event types
- Create admin dashboard for event approval

---

**Built with 💜 for making campus life more connected and fun!**
