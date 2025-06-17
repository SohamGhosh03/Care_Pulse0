import express from "express";
import multer from "multer";
import path from "path";
import { registerDoctor } from "../controller/doctorController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.post("/addnew", upload.single("docAvatar"), registerDoctor);

export default router;
