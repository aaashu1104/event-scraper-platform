import { useEffect, useState } from "react";

function App() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sydney Events</h1>

      {events.length === 0 ? (
        <p>No events found</p>
      ) : (
        events.map(event => (
          <div
            key={event._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "10px"
            }}
          >
            <h2>{event.title}</h2>
            <p>City: {event.city}</p>
            <p>
              Date:{" "}
              {new Date(event.dateTime).toLocaleString()}
            </p>

            <a
              href={event.originalUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get Tickets
            </a>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
