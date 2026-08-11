import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { env } from "../config/env.js";

export const authenticate = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      const error = new Error(
        "Authentication required"
      );

      error.statusCode = 401;

      return next(error);
    }

    let decoded;

    try {
      decoded = jwt.verify(
        token,
        env.jwtSecret
      );
    } catch (jwtError) {
      const error = new Error(
        "Invalid or expired authentication token"
      );

      error.statusCode = 401;

      return next(error);
    }

    const user = await User.findById(
      decoded.userId
    );

    if (!user) {
      const error = new Error(
        "User associated with this token no longer exists"
      );

      error.statusCode = 401;

      return next(error);
    }

    if (!user.isActive) {
      const error = new Error(
        "Your account has been deactivated"
      );

      error.statusCode = 403;

      return next(error);
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};