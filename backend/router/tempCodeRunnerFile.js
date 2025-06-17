import express from "express";
import dotenv from "dotenv";
import { dbConnection } from "./database/dbConnection.js";
import adminRouter from "./routes/adminRoute.js"; // ✅ Must match file

dotenv.config();
dbConnection();

const app = express();
app.use(express.json());

app.use("/api/admin", adminRouter); // ✅ Route mount point

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
