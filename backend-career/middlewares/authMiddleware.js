import pkg from "jsonwebtoken";
const { verify } = pkg;
import Student from "../models/studentModel.js";
import ErrorHandler from "../utils/errorHandler.js";

export async function auth(req, res, next) {
  const tokenHeader = req.header("Authorization");

  const token =
    tokenHeader && tokenHeader.startsWith("Bearer ")
      ? tokenHeader.slice(7).trim()
      : tokenHeader;

  console.log("token : ", token);

  if (!token) {
    return next(new ErrorHandler("Invalid token format", 401));
  }

  try {
    const decodedToken = verify(token, process.env.JWT_SECRET);

    const user = await Student.findById(decodedToken.id);

    if (!user) {
      return next(new ErrorHandler("User not found", 404));
    }

    req.user = user;
    next();
  } catch (error) {
    return next(new ErrorHandler("Invalid token", 401));
  }
}

export async function isAdmin(req, res, next) {
  try {
    const userId = req.user.id;
    const user = await findById(userId).select("+password");

    if (!user) {
      return next(new ErrorHandler("Invalid token. User not found.", 401));
    }

    if (user.role !== "admin") {
      return next(new ErrorHandler("Restricted.", 401));
    }

    req.user = user;
    next();
  } catch (error) {
    return next(new ErrorHandler("Unauthorized.", 401));
  }
}
