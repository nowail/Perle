import { Request, Response } from "express";
import { Project } from "../models/Project";

export class ProjectController {
  // Create a project
  static async createProject(req: Request, res: Response): Promise<void> {
    try {
      const { name, description, createdBy } = req.body;

      if (!name || !createdBy) {
        res.status(400).json({
          error: "Missing required fields: name, createdBy",
        });
        return;
      }

      const project = new Project({
        name,
        description,
        createdBy,
      });

      const savedProject = await project.save();
      res.status(201).json(savedProject);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Get project details
  static async getProjectById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const project = await Project.findById(id).populate(
        "createdBy",
        "name email role"
      );

      if (!project) {
        res.status(404).json({ error: "Project not found" });
        return;
      }

      res.json(project);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // List all projects
  static async getAllProjects(req: Request, res: Response): Promise<void> {
    try {
      const projects = await Project.find()
        .populate("createdBy", "name email role")
        .sort({ createdAt: -1 });
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Update project status or info
  static async updateProject(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const project = await Project.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      }).populate("createdBy", "name email role");

      if (!project) {
        res.status(404).json({ error: "Project not found" });
        return;
      }

      res.json(project);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
}
