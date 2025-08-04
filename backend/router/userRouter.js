import express from "express";
import upload from "../middlewares/multer.js";
import {
  patientRegister,
  loginPatient,
  getUserDetails,
  logoutPatient,
  addNewDoctor,
  getAllDoctors,
  logoutAdmin,
  getDoctorCount,
  getDashboardStats, // ✅ added
} from "../controller/userController.js";

import {
  addNewAdmin,
  loginAdmin,
} from "../controller/adminController.js";

import {
  isAdminAuthenticated,
  isPatientAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

// 🔹 Patient
router.post("/patient/register", patientRegister);
router.post("/patient/login", loginPatient);
router.get("/patient/me", isPatientAuthenticated, getUserDetails);
router.get("/patient/logout", isPatientAuthenticated, logoutPatient);

// 🔹 Admin
router.post("/admin/login", loginAdmin);
router.post("/admin/addnew", isAdminAuthenticated, addNewAdmin);
router.get("/admin/me", isAdminAuthenticated, getUserDetails);
router.get("/admin/logout", isAdminAuthenticated, logoutAdmin);

// 🔹 Doctor
router.post("/doctor/addnew", isAdminAuthenticated, upload.single("docAvatar"), addNewDoctor);
router.get("/doctors", getAllDoctors);
router.get("/dashboard/doctors/count", isAdminAuthenticated, getDoctorCount);

// 🔹 Dashboard Stats Route (New)
router.get("/admin/dashboard", isAdminAuthenticated, getDashboardStats); // ✅ NEW

export default router;
