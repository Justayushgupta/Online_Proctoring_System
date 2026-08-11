import {
  registerSchema,
  loginSchema
} from "../validators/authValidator.js";

import {
  registerCandidate,
  loginUser,
  getCurrentUser
} from "../services/authService.js";

import { env } from "../config/env.js";
import { successResponse } from "../utils/response.js";

const setAuthCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: env.cookieSameSite,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/"
  });
};

const sanitizeUser = (user) => {
  const userObject = user.toObject();

  delete userObject.password;

  return userObject;
};

export const register = async (req, res, next) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    const { user, token } =
      await registerCandidate(validatedData);

    setAuthCookie(res, token);

    return successResponse(
      res,
      201,
      "Candidate registered successfully",
      {
        user: sanitizeUser(user)
      }
    );
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const { user, token } =
      await loginUser(validatedData);

    setAuthCookie(res, token);

    return successResponse(
      res,
      200,
      "Login successful",
      {
        user: sanitizeUser(user)
      }
    );
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: env.cookieSecure,
      sameSite: env.cookieSameSite,
      path: "/"
    });

    return successResponse(
      res,
      200,
      "Logout successful"
    );
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await getCurrentUser(req.user._id);

    return successResponse(
      res,
      200,
      "Current user retrieved successfully",
      {
        user: sanitizeUser(user)
      }
    );
  } catch (error) {
    next(error);
  }
};