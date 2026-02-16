type StudentListProps = {
    students: string[];
  };
  
  function StudentList({ students }: StudentListProps) {
    return (
      <ul>
        {students.map((student) => (
          <li key={student}>{student}</li>
        ))}
      </ul>
    );
  }
  
  type EventProps = {
    eventName: string;
    venue: string;
    date: string;
    organizer: string;
    capacity: number;
    registeredStudents: string[];
  };
  
  function EventCard({
    eventName,
    venue,
    date,
    organizer,
    capacity,
    registeredStudents,
  }: EventProps) {
    return (
      <article>
        <h3>{eventName}</h3>
        <p><strong>Venue:</strong> {venue}</p>
        <p><strong>Date:</strong> {date}</p>
        <p><strong>Organizer:</strong> {organizer}</p>
        <p>
          <strong>Capacity:</strong> {registeredStudents.length} / {capacity}
        </p>
  
        <h4>Registered Students</h4>
        <StudentList students={registeredStudents} />
      </article>
    );
  }
  
  export default function UniversityEventRegistrationDashboard() {
    const events: EventProps[] = [
      {
        eventName: "Tech Symposium",
        venue: "Main Auditorium",
        date: "March 10, 2026",
        organizer: "Computer Science Department",
       capacity: 100, 
        registeredStudents: ["Sahawie", "Naim", "Sahanor"],
      },
      {
        eventName: "Leadership Seminar",
        venue: "Conference Hall B",
        date: "April 5, 2026",
        organizer: "Business School",
        capacity: 80,
        registeredStudents: [
          "Olo-an",
          "Mangili",
          "Garcia",
          "Hinnong",
          "Limug",
        ],
      },
      {
        eventName: "Sports Fest",
        venue: "University Sports Ground",
        date: "May 20, 2026",
        organizer: "Sports Committee",
        capacity: 150,
        registeredStudents: [
          "Khayte",
          "Ivan",
          "Titing Manalili",
        ],
      },
    ];
  
    return (
      <>
        <header>
          <h1>University Event Registration Dashboard</h1>
        </header>
  
        <main>
          <section>
            <h2>Event List</h2>
            {events.map((event) => (
              <EventCard key={event.eventName} {...event} />
            ))}
          </section>
  
          <section>
            <h2>Registered Students Overview</h2>
            {events.map((event) => (
              <article key={event.eventName}>
                <h3>{event.eventName}</h3>
                <StudentList students={event.registeredStudents} />
              </article>
            ))}
          </section>
        </main>
  
  
    
  
  
      </>
    );
  }