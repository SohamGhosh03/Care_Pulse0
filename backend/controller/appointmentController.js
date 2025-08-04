import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import { Appointment } from "../models/appointmentSchema.js";
import { Doctor } from "../models/doctorSchema.js";

// ✅ Twilio Setup
import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;
const client = twilio(accountSid, authToken);

// ✅ Utility: Send SMS
const sendSMS = async (to, message) => {
  try {
    if (!to.startsWith("+91")) to = `+91${to}`;
    await client.messages.create({
      body: message,
      from: twilioPhone,
      to,
    });
    console.log(`✅ SMS sent to ${to}`);
  } catch (error) {
    console.error("❌ SMS sending failed:", error);
  }
};

// ✅ Book Appointment
export const postAppointment = catchAsyncErrors(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    adhar,
    dob,
    gender,
    appointment_date,
    department,
    doctorId,
    hasVisited,
    address,
  } = req.body;

  if (
    !firstName || !lastName || !email || !phone || !adhar || !dob ||
    !gender || !appointment_date || !department || !doctorId || !address
  ) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }

  const doctor = await Doctor.findById(doctorId);
  if (!doctor) return next(new ErrorHandler("Doctor not found", 404));

  const patientId = req.user._id;

  const appointment = await Appointment.create({
    firstName,
    lastName,
    email,
    phone,
    adhar,
    dob,
    gender,
    appointment_date,
    department,
    doctor: {
      firstName: doctor.firstName,
      lastName: doctor.lastName,
    },
    doctorId,
    hasVisited,
    address,
    patientId,
  });

  res.status(200).json({
    success: true,
    appointment,
    message: "Appointment Sent!",
  });
});

// ✅ Get All Appointments
export const getAllAppointments = catchAsyncErrors(async (req, res, next) => {
  const appointments = await Appointment.find();
  res.status(200).json({ success: true, appointments });
});

// ✅ Get Appointment Count for Dashboard
export const getAppointmentCount = catchAsyncErrors(async (req, res, next) => {
  const totalAppointments = await Appointment.countDocuments();
  res.status(200).json({ success: true, totalAppointments });
});

// ✅ Update Status + SMS
export const updateAppointmentStatus = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;

  let appointment = await Appointment.findById(id);
  if (!appointment) return next(new ErrorHandler("Appointment not found!", 404));

  appointment = await Appointment.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true, useFindAndModify: false }
  );

  // ✅ Compose SMS
  let smsMessage = `Hello ${appointment.firstName}, your appointment status has been updated to "${status}". - CAREPULSE`;
  if (status.toLowerCase() === "accepted") {
    smsMessage = `Hello ${appointment.firstName}, your appointment on ${new Date(
      appointment.appointment_date
    ).toDateString()} has been ACCEPTED. See you soon! - CAREPULSE`;
  } else if (status.toLowerCase() === "rejected") {
    smsMessage = `Hello ${appointment.firstName}, your appointment on ${new Date(
      appointment.appointment_date
    ).toDateString()} has been REJECTED. Please contact reception. - CAREPULSE`;
  }

  await sendSMS(appointment.phone, smsMessage);

  res.status(200).json({
    success: true,
    message: "Appointment Status Updated and SMS Sent!",
  });
});

// ✅ Delete Appointment
export const deleteAppointment = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const appointment = await Appointment.findById(id);
  if (!appointment) return next(new ErrorHandler("Appointment Not Found!", 404));

  await appointment.deleteOne();
  res.status(200).json({
    success: true,
    message: "Appointment Deleted!",
  });
});
