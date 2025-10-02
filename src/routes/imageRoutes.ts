import { Router } from "express";
import { ImageController } from "../controllers/imageController";

const router = Router();

// Upload image to a project
router.post("/", ImageController.uploadImage);

// List images in a project
router.get("/project/:projectId", ImageController.getImagesByProject);

// Get single image
router.get("/:id", ImageController.getImageById);

export default router;
