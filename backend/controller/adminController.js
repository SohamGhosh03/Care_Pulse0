import Admin from "../models/adminSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//  ADD NEW ADMIN
export const addNewAdmin = async (req, res) => {
  try {
    console.log("Incoming admin data:", req.body);

    const {
      firstName,
      lastName,
      email,
      phone,
      aadhaar,
      dob,
      gender,
      password,
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !aadhaar ||
      !dob ||
      !gender ||
      !password
    ) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res
        .status(409)
        .json({ message: "Admin already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await Admin.create({
      firstName,
      lastName,
      email,
      phone,
      aadhaar,
      dob,
      gender,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "New admin added successfully",
      admin: {
        id: newAdmin._id,
        email: newAdmin.email,
      },
    });

  } catch (error) {
    console.error("Add Admin Error:", error);
    res
      .status(500)
      .json({ message: "Error adding new admin", error: error.message });
  }
};

//  LOGIN ADMIN — Now sets httpOnly cookie
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide email and password" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    //  Set token in httpOnly cookie
    res
      .cookie("adminToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // set to false for localhost
        sameSite: "Lax",
        maxAge: 24 * 60 * 60 * 1000, // 1 day
      })
      .status(200)
      .json({
        success: true,
        message: "Login successful",
        admin: {
          id: admin._id,
          email: admin.email,
        },
      });

  } catch (error) {
    console.error("Login Admin Error:", error);
    res
      .status(500)
      .json({ message: "Error logging in", error: error.message });
  }
};
