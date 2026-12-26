import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function ProtectedRoute({ children }) {
  const { user, checking } = useAuth();
  if (checking) return <p className="py-20 text-center text-silver">Loading...</p>;
  return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
