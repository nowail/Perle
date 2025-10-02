import { Router } from "express";
import { UserController } from "../controllers/userController";

const router = Router();

// Create a user
router.post("/", UserController.createUser);

// Get all users
router.get("/", UserController.getAllUsers);

// Get user by ID
router.get("/:id", UserController.getUserById);

export default router;
