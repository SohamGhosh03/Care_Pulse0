// models/doctorSchema.js
import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, "Please provide first name"],
  },
  lastName: {
    type: String,
    required: [true, "Please provide last name"],
  },
  email: {
    type: String,
    required: [true, "Please provide email"],
    unique: true,
  },
  phone: {
    type: String,
    required: [true, "Please provide phone number"],
  },
  aadhaar: {
    type: String,
    required: [true, "Please provide Aadhaar number"],
  },
  dob: {
    type: Date,
    required: [true, "Please provide Date of Birth"],
  },
  gender: {
    type: String,
    required: [true, "Please provide gender"],
  },
  password: {
    type: String,
    required: [true, "Please provide password"],
  },
  doctorDepartment: {
    type: String,
    required: [true, "Please provide department"],
  },
  docAvatar: {
    public_id: String,
    url: String,
  },
});

export default mongoose.model("Doctor", doctorSchema);
