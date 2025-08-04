import express from "express";
import {
  registerDoctor,
  getAllDoctors,
} from "../controller/doctorController.js";

const router = express.Router();

// Register a new doctor
router.post("/addnew", registerDoctor);

// Get all doctors
router.get("/", getAllDoctors);

export default router;
