import { Schema, model, Document } from "mongoose";

export interface ILocation {
  lat: number;
  lng: number;
  address: string;
}

export interface IPost extends Document {
  title: string;
  description: string;
  location: ILocation;
  createdAt: Date;
  updatedAt: Date;
}

const locationSchema = new Schema<ILocation>({
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  address: { type: String, required: true }
});

const postSchema = new Schema<IPost>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: locationSchema, required: true }
  },
  { timestamps: true }
);

export default model<IPost>("Post", postSchema);