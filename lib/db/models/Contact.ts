import { Schema, model, models, type Document, type Model } from "mongoose";

export interface IContact extends Document {
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: "unread" | "read";
  ip?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    subject: { type: String, trim: true, maxlength: 200, default: "" },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: { type: String, enum: ["unread", "read"], default: "unread" },
    ip: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true }
);

ContactSchema.index({ createdAt: -1 });

export const Contact: Model<IContact> =
  models.Contact || model<IContact>("Contact", ContactSchema);
