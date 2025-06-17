import { User } from "../models/userSchema.js";
import Admin from "../models/adminSchema.js";
import { catchAsyncErrors } from "./catchAsyncErrors.js";
import ErrorHandler from "./error.js";
import jwt from "jsonwebtoken";

// ✅ Middleware for Admin (Dashboard) Authentication
export const isAdminAuthenticated = catchAsyncErrors(async (req, res, next) => {
  const token = req.cookies.adminToken;

  if (!token) {
    return next(new ErrorHandler("Dashboard Admin is not authenticated!", 401));
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  req.admin = await Admin.findById(decoded.id); // ✅ Set to req.admin

  if (!req.admin) {
    return next(new ErrorHandler("Admin not found!", 404));
  }

  next();
});

// ✅ Middleware for Patient/User (Frontend) Authentication
export const isPatientAuthenticated = catchAsyncErrors(async (req, res, next) => {
  const token = req.cookies.patientToken;

  if (!token) {
    return next(new ErrorHandler("User is not authenticated!", 401));
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  req.user = await User.findById(decoded.id); // ✅ Still req.user for patients

  if (!req.user) {
    return next(new ErrorHandler("User not found!", 404));
  }

  next();
});

// ✅ Optional: Middleware for Role-Based Access
export const isAuthorized = (...roles) => {
  return (req, res, next) => {
    const role = req.user?.role || req.admin?.role;
    if (!roles.includes(role)) {
      return next(
        new ErrorHandler(`${role} not allowed to access this resource!`, 403)
      );
    }
    next();
  };
};
