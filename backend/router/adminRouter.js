import express from "express";
import { loginAdmin } from "../controller/adminController.js";
import { isAdminAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

// ✅ Admin login route
router.post("/login", loginAdmin);

// ✅ Route to get currently logged-in admin info
router.get("/me", isAdminAuthenticated, (req, res) => {
  res.status(200).json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
    },
  });
});

export default router;
