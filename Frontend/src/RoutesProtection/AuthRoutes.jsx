import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import LoadingSpinner from "../Componennts/LoadingSpinner";

const ProtectedRoute = ({ children }) => {
  const { authState, loading, setOpenLogin } = useAuthStore();
  const location = useLocation();

  if (loading) return <LoadingSpinner />;

  if (!authState) {
    console.log(authState);
    return <Navigate to="/" state={{ from: location.pathname }} replace />;
  }

  return children;
};

export default ProtectedRoute;
