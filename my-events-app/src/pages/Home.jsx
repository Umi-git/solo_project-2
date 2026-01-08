import React, { useEffect, useState } from 'react';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token = localStorage.getItem('token'); 
        console.log('Fetching events with token:', token);
        const response = await fetch('/api/events', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`, 
          },
        });
        console.log('Response:', response);
        if (!response.ok) throw new Error('Failed to fetch events');
        const data = await response.json();
        console.log('Fetched events:', data);
        setEvents(data);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError(err.message);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div>
      {error && <p className="text-red-500">{error}</p>}
      {events.length ? (
        events.map(event => (
          <div key={event.id} className="card">
            <h2>{event.title}</h2>
            <p>{event.date}</p>
            <a href={`/events/${event.id}`}>View Details</a>
          </div>
        ))
      ) : (
        <p>No events available.</p>
      )}
    </div>
  );
};

export default Home;