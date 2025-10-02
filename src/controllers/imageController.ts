import { Request, Response } from "express";
import { Image } from "../models/Image";
import { Project } from "../models/Project";

export class ImageController {
  // Upload image to a project
  static async uploadImage(req: Request, res: Response): Promise<void> {
    try {
      const { projectId, uri, width, height, metadata } = req.body;

      if (!projectId || !uri || !width || !height) {
        res.status(400).json({
          error: "Missing required fields: projectId, uri, width, height",
        });
        return;
      }

      // Verify project exists
      const project = await Project.findById(projectId);
      if (!project) {
        res.status(404).json({ error: "Project not found" });
        return;
      }

      if (width <= 0 || height <= 0) {
        res.status(400).json({
          error: "Width and height must be positive numbers",
        });
        return;
      }

      const image = new Image({
        projectId,
        uri,
        width: Number(width),
        height: Number(height),
        metadata,
      });

      const savedImage = await image.save();
      res.status(201).json(savedImage);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // List images in a project
  static async getImagesByProject(req: Request, res: Response): Promise<void> {
    try {
      const { projectId } = req.params;
      const images = await Image.find({ projectId }).sort({ createdAt: -1 });
      res.json(images);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Get single image
  static async getImageById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const image = await Image.findById(id).populate(
        "projectId",
        "name description"
      );

      if (!image) {
        res.status(404).json({ error: "Image not found" });
        return;
      }

      res.json(image);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
}
