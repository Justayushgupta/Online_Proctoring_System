export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      const error = new Error(
        "Authentication required"
      );

      error.statusCode = 401;

      return next(error);
    }

    if (!allowedRoles.includes(req.user.role)) {
      const error = new Error(
        "You do not have permission to access this resource"
      );

      error.statusCode = 403;

      return next(error);
    }

    next();
  };
};