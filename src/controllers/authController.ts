import { RequestHandler } from "express";
import { validationResult } from "express-validator";
import BaseError from "../utils/base-error";
import { httpStatusCodes } from "../utils/http-status-codes";
import { registerUser } from "../services/authService";

/**
 * Registers a new user.
 */
export const register: RequestHandler = async (req, res, next) => {
  const { username, password } = req.body;

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const createdUser = await registerUser({ username, password });

    if (!createdUser) {
      throw new BaseError(
        "Failed to create user",
        httpStatusCodes.INTERNAL_SERVER
      );
    }

    console.log("This is created user", createdUser);
    const userObject = createdUser.toObject();
    const { password: _, ...userData } = userObject;

    res.status(httpStatusCodes.CREATED).json({
      status: "success",
      msg: "Signup successful!",
      data: { ...userData },
    });
  } catch (error: any) {
    if (!error.statusCode) {
      error.statusCode = httpStatusCodes.INTERNAL_SERVER;
    }
    next(error);
  }
};

