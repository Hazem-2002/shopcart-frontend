import React, { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { toast } from "react-toastify";

const ProtectedRoute = ({ isAuthenticated }) => {
  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("You must be logged in to access this page.");
    }
  }, [isAuthenticated]);

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default React.memo(ProtectedRoute);
