import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Adjust the path if necessary

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/signin" />;
};

export default ProtectedRoute;