import mongoose, { Schema, Document, Model } from "mongoose";
import { IUser } from "./User";

export interface IProject extends Document {
  name: string;
  description?: string;
  createdBy: IUser["_id"];
  status: "active" | "completed" | "archived";
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    name: { type: String, required: true, index: true },
    description: { type: String },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["active", "completed", "archived"],
      default: "active",
    },
  },
  { timestamps: true }
);

export const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);
