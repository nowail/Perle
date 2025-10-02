import { Router } from "express";
import { AnnotationController } from "../controllers/annotationController";

const router = Router();

// Save an annotation
router.post("/", AnnotationController.saveAnnotation);

// Query annotations by label, annotator, imageId, or projectId
router.get("/", AnnotationController.queryAnnotations);

// Get annotation by ID
router.get("/:id", AnnotationController.getAnnotationById);

// Get annotations of an image sorted by area (rank)
router.get(
  "/image/:imageId/rank",
  AnnotationController.getAnnotationsByImageRank
);

// Get relative rank by area within an image
router.get("/:id/rank", AnnotationController.getAnnotationRank);

export default router;
