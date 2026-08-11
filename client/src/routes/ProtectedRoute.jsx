import { Navigate, useLocation } from "react-router-dom";

import useAuthStore from "../store/authStore.js";

const ProtectedRoute = ({
  children,
  allowedRoles
}) => {
  const location = useLocation();

  const {
    user,
    isAuthenticated,
    isLoading
  } = useAuthStore();

  if (isLoading) {
    return null;
  }

  if (
    !isAuthenticated ||
    !user
  ) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname
        }}
      />
    );
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(
      user.role
    )
  ) {
    return (
      <Navigate
        to={
          user.role === "ADMIN"
            ? "/admin/dashboard"
            : "/candidate/dashboard"
        }
        replace
      />
    );
  }

  return children;
};

export default ProtectedRoute;