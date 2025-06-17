import Doctor from "../models/doctorSchema.js";
import cloudinary from "../utils/cloudinary.js";
import fs from "fs";
import path from "path";

export const registerDoctor = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      password,
      aadhaar,
      dob,
      gender,
      doctorDepartment,
    } = req.body;

    const avatarFile = req.file;

    if (!avatarFile) {
      return res.status(400).json({ message: "Doctor avatar is required" });
    }

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(avatarFile.path, {
      folder: "hospital/doctors",
    });

    // Remove local file after upload
    fs.unlinkSync(avatarFile.path);

    const doctor = await Doctor.create({
      firstName,
      lastName,
      email,
      phone,
      password,
      aadhaar,
      dob,
      gender,
      doctorDepartment,
      docAvatar: {
        public_id: result.public_id,
        url: result.secure_url,
      },
    });

    res.status(201).json({
      message: "Doctor registered successfully",
      doctor,
    });
  } catch (error) {
    console.error("❌ Error registering doctor:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
