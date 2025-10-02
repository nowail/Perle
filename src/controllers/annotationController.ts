import { Request, Response } from "express";
import { Annotation } from "../models/Annotation";
import { Image } from "../models/Image";
import { computeMaskArea } from "../utils/area";

export class AnnotationController {
  // Save an annotation
  static async saveAnnotation(req: Request, res: Response): Promise<void> {
    try {
      const { projectId, imageId, label, annotatorId, mask, bbox, area } =
        req.body;

      if (!projectId || !imageId || !label || !annotatorId || !mask) {
        res.status(400).json({
          error:
            "Missing required fields: projectId, imageId, label, annotatorId, mask",
        });
        return;
      }

      // Verify image exists
      const image = await Image.findById(imageId);
      if (!image) {
        res.status(400).json({ error: "Invalid imageId" });
        return;
      }

      // Compute area if not provided
      const computedArea =
        typeof area === "number"
          ? area
          : computeMaskArea(mask, image.width, image.height);

      const annotation = new Annotation({
        projectId,
        imageId,
        label,
        annotatorId,
        mask,
        bbox,
        area: computedArea,
      });

      const savedAnnotation = await annotation.save();
      res.status(201).json(savedAnnotation);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Retrieve annotation by ID
  static async getAnnotationById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const annotation = await Annotation.findById(id)
        .populate("projectId", "name description")
        .populate("imageId", "uri width height")
        .populate("annotatorId", "name email role");

      if (!annotation) {
        res.status(404).json({ error: "Annotation not found" });
        return;
      }

      res.json(annotation);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Query annotations by label, annotator, imageId, or projectId
  static async queryAnnotations(req: Request, res: Response): Promise<void> {
    try {
      const { label, annotatorId, imageId, projectId } = req.query;

      const filter: any = {};
      if (label) filter.label = label;
      if (annotatorId) filter.annotatorId = annotatorId;
      if (imageId) filter.imageId = imageId;
      if (projectId) filter.projectId = projectId;

      const annotations = await Annotation.find(filter)
        .populate("projectId", "name description")
        .populate("imageId", "uri width height")
        .populate("annotatorId", "name email role")
        .sort({ createdAt: -1 });

      res.json(annotations);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Get annotations of an image sorted by area (rank)
  static async getAnnotationsByImageRank(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const { imageId } = req.params;

      const annotations = await Annotation.find({ imageId })
        .populate("annotatorId", "name email")
        .sort({ area: -1 });

      res.json(annotations);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Get relative rank by area within an image
  static async getAnnotationRank(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const annotation = await Annotation.findById(id);

      if (!annotation) {
        res.status(404).json({ error: "Annotation not found" });
        return;
      }

      // Get all annotations for the same image sorted by area (descending)
      const siblings = await Annotation.find({ imageId: annotation.imageId })
        .select({ _id: 1, area: 1 })
        .lean();

      const sorted = siblings
        .map((a) => ({ id: String(a._id), area: a.area ?? 0 }))
        .sort((a, b) => b.area - a.area);

      const idx = sorted.findIndex((a) => a.id === String(annotation._id));

      res.json({
        annotationId: id,
        area: annotation.area,
        rank: idx >= 0 ? idx + 1 : null,
        total: sorted.length,
        imageId: annotation.imageId,
      });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
}
