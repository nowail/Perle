import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import morgan from "morgan";

import { connectToDatabase } from "./setup/db";
// Import models to ensure they are registered
import "./models/User";
import "./models/Project";
import "./models/Image";
import "./models/Annotation";
import projectRoutes from "./routes/projectRoutes";
import imageRoutes from "./routes/imageRoutes";
import annotationRoutes from "./routes/annotationRoutes";
import userRoutes from "./routes/userRoutes";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

// API routes
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/annotations", annotationRoutes);

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;

connectToDatabase()
  .then(() => {
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error: Error) => {
    // eslint-disable-next-line no-console
    console.error("Failed to start server:", error);
    process.exit(1);
  });

export default app;
