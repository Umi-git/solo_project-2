import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
export default function EventDetails() {
const { id } = useParams();
const [event, setEvent] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
useEffect(() => {
async function fetchEvent() {
try {
const response = await fetch(`/api/events/${id}`);
if (!response.ok) throw new Error('Event not found');
const data = await response.json();
setEvent(data);
} catch (err) {
setError(err.message);
} finally {
setLoading(false);
}
}
fetchEvent();
}, [id]);
if (loading) return <p className="p-4">Loading...</p>;
if (error) return <p className="p-4 text-red-500">{error}</p>;
if (!event) return <p className="p-4">Event not found</p>;
return (
<div className="p-4 max-w-2xl mx-auto">
<Link to="/" className="text-blue-500 mb-4 inline-block">
← Back to Events
</Link>
<h1 className="text-3xl font-bold mb-2">{event.title}</h1>
<p className="text-gray-500 mb-4">
{new Date(event.date).toLocaleDateString('de-DE', {
day: 'numeric',
month: 'long',
year: 'numeric',
hour: '2-digit',
minute: '2-digit'
})}
</p>
{event.location && (
<p className="mb-4">📍 {event.location}</p>
)}
{event.description && (
<p className="text-gray-700">{event.description}</p>
)}
</div>
);
}