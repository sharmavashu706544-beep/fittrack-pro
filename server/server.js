import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import nutritionRoutes from "./routes/nutrition.js";
import plannerRoutes from "./routes/planner.js";
import aiRoutes from "./routes/ai.js";
import progressRoutes from "./routes/progress.js";
import adminRoutes from "./routes/admin.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.set("trust proxy", 1); // needed behind Render
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "FitTrack Pro API is running" });
});
app.use("/api/auth", authRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/planner", plannerRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/admin", adminRoutes);

app.use((error, req, res, next) => {
  console.error(error);
  const invalid = error.name === "ValidationError";
  const status = error.status || (invalid ? 400 : 500);
  res.status(status).json({
    message: error.status || invalid ? error.message : "Something went wrong",
  });
});

await connectDB();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
