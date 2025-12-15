import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  createProject,
  getProjects,
} from "../controllers/project.controller.js";

const router = express.Router();

router.use(auth);

router.post("/", createProject);
router.get("/", getProjects);

export default router;

