import { Navigate } from "react-router-dom";

import useAuthStore from "../store/authStore.js";

const PublicRoute = ({
  children
}) => {
  const {
    user,
    isAuthenticated,
    isLoading
  } = useAuthStore();

  if (isLoading) {
    return null;
  }

  if (
    isAuthenticated &&
    user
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

export default PublicRoute;