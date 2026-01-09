import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch('/api/events');
        if (!response.ok) throw new Error('Failed to fetch events');
        const data = await response.json();
        setEvents(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="p-4 max-w-4xl mx-auto">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Events</h1>
      {events.length === 0 ? (
        <p className="text-gray-500">No events available</p>
      ) : (
        <ul className="space-y-4">
          {events.map((event) => (
            <li
              key={event.id}
              className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow border"
            >
              <Link to={`/events/${event.id}`}>
                <h2 className="text-lg font-semibold text-gray-800">{event.title}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(event.date).toLocaleDateString('de-DE', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
                {event.location && (
                  <p className="text-sm text-gray-400 mt-1">:runde_reißzwecke: {event.location}</p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}