import express from "express";
import auth from "../middleware/auth.middleware.js";
import { createTask, getTasks } from "../controllers/task.controller.js";

const router = express.Router();

router.use(auth);

router.post("/", createTask);
router.get("/", getTasks);

export default router;
