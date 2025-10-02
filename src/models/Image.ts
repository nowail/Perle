import mongoose, { Schema, Document, Model } from "mongoose";
import { IProject } from "./Project";

export interface IImage extends Document {
  projectId: IProject["_id"];
  uri: string;
  width: number;
  height: number;
  metadata?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ImageSchema = new Schema<IImage>(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    uri: { type: String, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Image: Model<IImage> =
  mongoose.models.Image || mongoose.model<IImage>("Image", ImageSchema);
