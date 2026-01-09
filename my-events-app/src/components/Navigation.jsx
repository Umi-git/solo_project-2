import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Navigation() {
const { token, logout } = useAuth();
return (
<nav className="bg-gray-800 text-white p-4">
<div className="flex justify-between items-center max-w-4xl mx-auto">
<Link to="/" className="font-bold text-xl">Event App</Link>
<div className="flex gap-4">
<Link to="/">Home</Link>
{token ? (
<>
<Link to="/create-event">Create Event</Link>
<button onClick={logout}>Sign Out</button>
</>
) : (
<>
<Link to="/signin">Sign In</Link>
<Link to="/signup">Sign Up</Link>
</>
)}
</div>
</div>
</nav>
);
}