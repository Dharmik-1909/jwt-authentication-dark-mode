import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, guestOnly = false }) {
  const { token } = useAuth();
  if (guestOnly) return token ? <Navigate to="/profile" replace /> : children;
  return token ? children : <Navigate to="/login" replace />;
}
