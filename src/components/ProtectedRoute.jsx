import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiLoader } from "react-icons/fi";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return (
    <div style={styles.center}>
      <FiLoader size={28} color="#2563EB" />
    </div>
  );

  if (!user) return <Navigate to="/login" />;

  return children;
};

const styles = {
  center: {
    display: "flex", justifyContent: "center",
    alignItems: "center", height: "100vh",
  },
};

export default ProtectedRoute;