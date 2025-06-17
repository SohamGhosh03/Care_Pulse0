import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      console.error("❌ MONGO_URI is not defined in .env");
      process.exit(1);
    }

    console.log("📡 Connecting to MongoDB...");

    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      dbName: "MERN_STACK_HOSPITAL_MANAGEMENT_SYSTEM"
    });

    console.log("✅ Connected to MongoDB successfully.");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  }
};

export default connectDB; // ✅ default export!
