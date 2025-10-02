import { Router } from "express";
import { ProjectController } from "../controllers/projectController";

const router = Router();

// Create a project
router.post("/", ProjectController.createProject);

// Get all projects
router.get("/", ProjectController.getAllProjects);

// Get project details
router.get("/:id", ProjectController.getProjectById);

// Update project status or info
router.patch("/:id", ProjectController.updateProject);

export default router;
