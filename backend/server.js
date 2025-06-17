// server.js

// ✅ Load environment variables first
import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./database/dbConnection.js";

// ✅ Import Cloudinary properly (v2 is the official API)
import { v2 as cloudinary } from "cloudinary";

// ✅ Configure Cloudinary with environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ✅ Safe console logging (avoid printing secrets)
console.log("✅ Cloudinary configured:", {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
});

const PORT = process.env.PORT || 4000;

// ✅ Connect to DB, then start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
    process.exit(1);
  });
