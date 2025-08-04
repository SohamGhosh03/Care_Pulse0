// app.js
import express from "express";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import fileUpload from "express-fileupload";
import { errorMiddleware } from "./middlewares/error.js";

// Load environment variables
config({ path: "./.env" });

// Import routes
import adminRouter from "./router/adminRouter.js";
import messageRouter from "./router/messageRouter.js";
import userRouter from "./router/userRouter.js";
import appointmentRouter from "./router/appointmentRouter.js";
import doctorRouter from "./router/doctorRouter.js";

// Import DB connection
import connectDB from "./database/dbConnection.js";

// Initialize express app
const app = express();

// Connect to MongoDB
connectDB();

// ✅ CORS Setup for Multiple Frontends (Admin + User)
app.use(cors({
  origin: [
    process.env.FRONTEND_URI,    // e.g. http://localhost:5174 (user)
    process.env.DASHBORD_URI     // e.g. http://localhost:5173 (admin)
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true, // Allows cookies to be sent
}));

// ✅ Middleware
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: "/tmp/",
}));

// ✅ API Routes
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/message", messageRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/appointment", appointmentRouter);
app.use("/api/v1/doctor", doctorRouter);

// ✅ Global Error Middleware
app.use(errorMiddleware);

export default app;
