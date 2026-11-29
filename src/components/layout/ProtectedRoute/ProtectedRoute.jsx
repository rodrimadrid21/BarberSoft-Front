import { Navigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";

// Si no hay sesión, manda al login. Si hay, muestra lo que envuelve (children).
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
