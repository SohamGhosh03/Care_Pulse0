import express from "express";
import upload from "../middlewares/multer.js"
import {
  patientRegister,
  loginPatient,
  getUserDetails,
  logoutPatient,
  addNewDoctor,
  getAllDoctors,
  logoutAdmin,
} from "../controller/userController.js";

import {
  addNewAdmin,
  loginAdmin
} from "../controller/adminController.js";

import {
  isAdminAuthenticated,
  isPatientAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

// 🔹 Patient Routes
router.post("/patient/register", patientRegister);
router.post("/patient/login", loginPatient);
router.get("/patient/me", isPatientAuthenticated, getUserDetails);
router.get("/patient/logout", isPatientAuthenticated, logoutPatient);

// 🔹 Admin Routes
router.post("/admin/login", loginAdmin); // ✅ Added admin login route
router.post("/admin/addnew", isAdminAuthenticated, addNewAdmin);
router.get("/admin/me", isAdminAuthenticated, getUserDetails);
router.get("/admin/logout", isAdminAuthenticated, logoutAdmin);

// 🔹 Doctor Routes   changing here**
router.post("/doctor/addnew", isAdminAuthenticated,upload.single("docAvatar"), addNewDoctor);
router.get("/doctors", getAllDoctors);

export default router;
