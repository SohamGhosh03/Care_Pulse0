import Admin from "../models/adminSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ✅ ADD NEW ADMIN
export const addNewAdmin = async (req, res) => {
  try {
    console.log("Incoming admin data:", req.body); // 🔍 DEBUG LOG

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

    // 🔍 Validate required fields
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

    // 🔍 Check for existing admin
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(409).json({ message: "Admin already exists with this email" });
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🧾 Create new admin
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
    res.status(500).json({ message: "Error adding new admin", error: error.message });
  }
};

// ✅ LOGIN ADMIN
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔍 Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide email and password" });
    }

    // 🔍 Find admin
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 🔐 Check password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 🎫 Generate JWT
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      admin: {
        id: admin._id,
        email: admin.email,
      },
    });
  } catch (error) {
    console.error("Login Admin Error:", error);
    res.status(500).json({ message: "Error logging in", error: error.message });
  }
};
