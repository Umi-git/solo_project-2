import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route 
          path="/create-event" 
          element={<ProtectedRoute><CreateEvent /></ProtectedRoute>} 
        />
      </Routes>
    </Router>
  );
}

export default App;