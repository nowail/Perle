import { Request, Response } from "express";
import { User } from "../models/User";

export class UserController {
  // Create a user (for testing purposes)
  static async createUser(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, role = "annotator" } = req.body;

      if (!name || !email) {
        res.status(400).json({
          error: "Missing required fields: name, email",
        });
        return;
      }

      const user = new User({
        name,
        email,
        role,
      });

      const savedUser = await user.save();
      res.status(201).json(savedUser);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Get all users
  static async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await User.find().sort({ createdAt: -1 });
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  // Get user by ID
  static async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const user = await User.findById(id);

      if (!user) {
        res.status(404).json({ error: "User not found" });
        return;
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
}
