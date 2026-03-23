import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";

import topicRoutes from "./routes/topicRoutes";
import companyRoutes from "./routes/companyRoutes";
import problemRoutes from "./routes/problemRoutes";
import aptitudeRoutes from "./routes/aptitudeRoutes";


dotenv.config();

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Connect Database */
connectDB();

/* Test Route */
app.get("/", (req, res) => {
  res.send("AlgoNexus API Running 🚀");
});

/* API Routes */
app.use("/api/topics", topicRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/aptitude", aptitudeRoutes);


/* Start Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});