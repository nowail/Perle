import mongoose, { Schema, Document, Model } from "mongoose";
import { IProject } from "./Project";
import { IImage } from "./Image";
import { IUser } from "./User";
import { Mask, BBox } from "../types/Mask";

export interface IAnnotation extends Document {
  projectId: IProject["_id"];
  imageId: IImage["_id"];
  label: string;
  annotatorId: IUser["_id"];
  mask: Mask;
  bbox?: BBox;
  area: number;
  createdAt: Date;
  updatedAt: Date;
}

const AnnotationSchema = new Schema<IAnnotation>(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    imageId: {
      type: Schema.Types.ObjectId,
      ref: "Image",
      required: true,
      index: true,
    },
    label: { type: String, required: true, index: true },
    annotatorId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    mask: {
      type: Schema.Types.Mixed,
      required: true,
    },
    bbox: {
      x: { type: Number },
      y: { type: Number },
      width: { type: Number },
      height: { type: Number },
    },
    area: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Annotation: Model<IAnnotation> =
  mongoose.models.Annotation ||
  mongoose.model<IAnnotation>("Annotation", AnnotationSchema);
