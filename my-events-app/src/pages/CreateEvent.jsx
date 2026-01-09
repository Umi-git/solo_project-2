import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function CreateEvent() {
const [title, setTitle] = useState('');
const [date, setDate] = useState('');
const [description, setDescription] = useState('');
const [error, setError] = useState(null);
const [loading, setLoading] = useState(false);
const { token } = useAuth();
const navigate = useNavigate();
async function handleSubmit(e) {
e.preventDefault();
setLoading(true);
setError(null);
try {
const response = await fetch('/api/events', {
method: 'POST',
headers: {
'Content-Type': 'application/json',
'Authorization': `Bearer ${token}`
},
body: JSON.stringify({ title, date, description })
});
if (!response.ok) {
const data = await response.json();
throw new Error(data.message || 'Failed to create event');
}
navigate('/');
} catch (err) {
setError(err.message);
} finally {
setLoading(false);
}
}
return (
<div className="p-4 max-w-md mx-auto">
<h1 className="text-2xl font-bold mb-4">Create Event</h1>
{error && <p className="text-red-500 mb-4">{error}</p>}
<form onSubmit={handleSubmit} className="space-y-4">
<input
type="text"
placeholder="Event Title"
value={title}
onChange={(e) => setTitle(e.target.value)}
required
className="w-full border p-2 rounded"
/>
<input
type="datetime-local"
value={date}
onChange={(e) => setDate(e.target.value)}
required
className="w-full border p-2 rounded"
/>
<textarea
placeholder="Description (optional)"
value={description}
onChange={(e) => setDescription(e.target.value)}
className="w-full border p-2 rounded"
rows={3}
/>
<button
type="submit"
disabled={loading}
className="w-full bg-blue-500 text-white p-2 rounded disabled:opacity-50"
>
{loading ? 'Creating...' : 'Create Event'}
</button>
</form>
</div>
);
}