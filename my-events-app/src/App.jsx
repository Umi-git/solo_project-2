import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';
export default function App() {
return (
<>
<Navigation />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/signin" element={<SignIn />} />
<Route path="/signup" element={<SignUp />} />
<Route path="/events/:id" element={<EventDetails />} />
<Route path="/create-event" element={
<ProtectedRoute>
<CreateEvent />
</ProtectedRoute>
} />
</Routes>
</>
);
}