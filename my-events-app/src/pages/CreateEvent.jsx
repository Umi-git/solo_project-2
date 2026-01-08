import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext'; // Import useAuth

const CreateEvent = () => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token'); // Get the token

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Include the token
        },
        body: JSON.stringify({ title, date }),
      });
      if (!response.ok) throw new Error('Event creation failed');
      // Optionally reset form or navigate
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="text-red-500">{error}</p>}
      <input type="text" onChange={(e) => setTitle(e.target.value)} placeholder="Event Title" />
      <input type="date" onChange={(e) => setDate(e.target.value)} />
      <button type="submit">Create Event</button>
    </form>
  );
};

export default CreateEvent;