import { Doctor } from "../models/doctorSchema.js";
import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";

// Register a new doctor
export const registerDoctor = catchAsyncErrors(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    aadhaar,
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
    !aadhaar ||
    !dob ||
    !gender ||
    !password ||
    !doctorDepartment
  ) {
    return next(new ErrorHandler("Please provide all required fields", 400));
  }

  const doctorExists = await Doctor.findOne({ email });
  if (doctorExists) {
    return next(
      new ErrorHandler("Doctor with this email already exists", 409)
    );
  }

  const newDoctor = await Doctor.create({
    firstName,
    lastName,
    email,
    phone,
    aadhaar,
    dob,
    gender,
    password,
    doctorDepartment,
  });

  res.status(201).json({
    success: true,
    message: "Doctor Registered Successfully",
    doctor: newDoctor,
  });
});

// Get all registered doctors
export const getAllDoctors = catchAsyncErrors(async (req, res, next) => {
  const doctors = await Doctor.find().select("-password -__v");
  res.status(200).json({
    success: true,
    doctors,
  });
});
