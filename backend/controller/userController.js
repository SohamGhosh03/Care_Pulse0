import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import { User } from "../models/userSchema.js";
import { Appointment } from "../models/appointmentSchema.js";
import ErrorHandler from "../middlewares/error.js";
import { generateToken } from "../utils/jwtToken.js";

// ✅ Patient Registration
export const patientRegister = catchAsyncErrors(async (req, res, next) => {
  const { firstName, lastName, email, phone, adhar, dob, gender, password } = req.body;

  if (!firstName || !lastName || !email || !phone || !adhar || !dob || !gender || !password) {
    return next(new ErrorHandler("Please fill out all required fields", 400));
  }

  if (!/^\d{10}$/.test(phone)) {
    return next(new ErrorHandler("Phone number must be exactly 10 digits", 400));
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new ErrorHandler("User already registered", 400));
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    phone,
    adhar,
    dob,
    gender,
    password,
    role: "Patient",
  });

  generateToken(user, "Patient registered successfully", 200, res);
});

// ✅ Patient Login
export const loginPatient = catchAsyncErrors(async (req, res, next) => {
  const { email, password, confirmPassword } = req.body;

  if (!email || !password || !confirmPassword) {
    return next(new ErrorHandler("Please fill out all fields", 400));
  }

  if (password !== confirmPassword) {
    return next(new ErrorHandler("Passwords do not match", 400));
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user || user.role !== "Patient") {
    return next(new ErrorHandler("Patient account not found", 404));
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return next(new ErrorHandler("Invalid credentials", 401));
  }

  generateToken(user, "Patient login successful", 200, res);
});

// ✅ Admin Registration
export const addNewAdmin = catchAsyncErrors(async (req, res, next) => {
  const { firstName, lastName, email, phone, adhar, dob, gender, password } = req.body;

  if (!firstName || !lastName || !email || !phone || !adhar || !dob || !gender || !password) {
    return next(new ErrorHandler("Please fill out all required fields", 400));
  }

  const isRegistered = await User.findOne({ email });
  if (isRegistered) {
    return next(new ErrorHandler("Admin with this email already exists", 400));
  }

  const admin = await User.create({
    firstName,
    lastName,
    email,
    phone,
    adhar,
    dob,
    gender,
    password,
    role: "Admin",
  });

  res.status(200).json({
    success: true,
    message: "New admin registered",
    admin,
  });
});

// ✅ Doctor Registration (no avatar)
export const addNewDoctor = catchAsyncErrors(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    adhar,
    dob,
    gender,
    password,
    doctorDepartment,
  } = req.body;

  if (
    !firstName ||
    !lastName ||
    !email ||
    !phone ||
    !adhar ||
    !dob ||
    !gender ||
    !password ||
    !doctorDepartment
  ) {
    return next(new ErrorHandler("Please fill out all required fields", 400));
  }

  const isRegistered = await User.findOne({ email });
  if (isRegistered) {
    return next(new ErrorHandler("Doctor with this email already exists", 400));
  }

  const doctor = await User.create({
    firstName,
    lastName,
    email,
    phone,
    adhar,
    dob,
    gender,
    password,
    role: "Doctor",
    doctorDepartment,
  });

  res.status(200).json({
    success: true,
    message: "New doctor registered",
    doctor,
  });
});

// ✅ Get All Doctors
export const getAllDoctors = catchAsyncErrors(async (req, res, next) => {
  const doctors = await User.find({ role: "Doctor" }).select("firstName lastName doctorDepartment");

  res.status(200).json({
    success: true,
    doctors,
  });
});

// ✅ Get Doctor Count for Dashboard
export const getDoctorCount = catchAsyncErrors(async (req, res, next) => {
  const totalDoctors = await User.countDocuments({ role: "Doctor" });

  res.status(200).json({
    success: true,
    totalDoctors,
  });
});

// ✅ Get Combined Stats for Dashboard
export const getDashboardStats = catchAsyncErrors(async (req, res, next) => {
  const doctorCount = await User.countDocuments({ role: "Doctor" });
  const appointmentCount = await Appointment.countDocuments();

  res.status(200).json({
    success: true,
    doctorCount,
    appointmentCount,
  });
});

// ✅ Get User Details
export const getUserDetails = catchAsyncErrors(async (req, res, next) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    user,
  });
});

// ✅ Logout Admin
export const logoutAdmin = catchAsyncErrors(async (req, res, next) => {
  res
    .status(200)
    .cookie("adminToken", "", {
      httpOnly: true,
      maxAge: 0,
    })
    .json({
      success: true,
      message: "Admin logged out successfully",
    });
});

// ✅ Logout Patient
export const logoutPatient = catchAsyncErrors(async (req, res, next) => {
  res
    .status(200)
    .cookie("patientToken", "", {
      httpOnly: true,
      maxAge: 0,
      secure: true,
      sameSite: "None",
    })
    .json({
      success: true,
      message: "Patient logged out successfully",
    });
});
