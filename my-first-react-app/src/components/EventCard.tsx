type EventProps = {
  eventName: string;
  venue: string;
  date: string;
  organizer: string;
  capacity: number;
  registeredStudents: string[];
};

const EventCard = (props: EventProps) => {
  return (
    <div>
      <h2>{props.eventName}</h2>
      <p>{props.venue}</p>
      <p>{props.date}</p>
      <p>{props.organizer}</p>
      <p>{props.capacity}</p>
      <p>{props.registeredStudents.length}</p>
    </div>
  );
};

export default EventCard;