import mongoose from "mongoose";
import dotenv from "dotenv";
import AptitudeQuestion from "../models/AptitudeQuestion";

dotenv.config();

mongoose.connect(process.env.MONGO_URI!)
  .then(async () => {
    console.log("✅ Connected");

    // Delete ALL aptitude questions
    const result = await AptitudeQuestion.deleteMany({});
    console.log(`🗑️ Deleted ${result.deletedCount} questions`);

    // Check count
    const count = await AptitudeQuestion.countDocuments();
    console.log(`📊 Remaining questions: ${count}`);

    mongoose.disconnect();
  })
  .catch((err) => {
    console.error("❌ Error:", err);
    process.exit(1);
  });