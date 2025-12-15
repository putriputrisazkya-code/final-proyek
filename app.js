import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./src/routes/auth.routes.js";
import projectRoutes from "./src/routes/project.routes.js";
import taskRoutes from "./src/routes/task.routes.js";

import logger from "./src/middleware/logger.middleware.js";
import errorHandler from "./src/middleware/error.middleware.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(logger);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
    timestamp: new Date(),
    uptime: process.uptime(),
  });
});

// Error Handler
app.use(errorHandler);

export default app;
