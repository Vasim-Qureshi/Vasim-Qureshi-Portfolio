import { Schema, model, models, type Document, type Model } from "mongoose";

export type ProjectType =
  | "new-website"
  | "web-app"
  | "e-commerce"
  | "saas-platform"
  | "landing-page"
  | "redesign"
  | "maintenance"
  | "other";

export type BudgetRange =
  | "under-25k"
  | "25k-75k"
  | "75k-1.5l"
  | "1.5l-5l"
  | "5l-plus"
  | "not-sure";

export type Timeline =
  | "asap"
  | "1-2-weeks"
  | "1-month"
  | "1-3-months"
  | "flexible";

export type EngagementType = "one-time" | "part-time" | "full-time" | "retainer";

export interface IHire extends Document {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  projectType: ProjectType;
  budget: BudgetRange;
  timeline: Timeline;
  engagementType: EngagementType;
  message: string;
  referenceLinks?: string;
  status: "unread" | "read" | "in-discussion" | "closed";
  ip?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const HireSchema = new Schema<IHire>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    phone: { type: String, trim: true, maxlength: 30, default: "" },
    company: { type: String, trim: true, maxlength: 150, default: "" },
    role: { type: String, trim: true, maxlength: 150, default: "" },
    projectType: {
      type: String,
      enum: [
        "new-website",
        "web-app",
        "e-commerce",
        "saas-platform",
        "landing-page",
        "redesign",
        "maintenance",
        "other",
      ],
      required: true,
    },
    budget: {
      type: String,
      enum: ["under-25k", "25k-75k", "75k-1.5l", "1.5l-5l", "5l-plus", "not-sure"],
      required: true,
    },
    timeline: {
      type: String,
      enum: ["asap", "1-2-weeks", "1-month", "1-3-months", "flexible"],
      required: true,
    },
    engagementType: {
      type: String,
      enum: ["one-time", "part-time", "full-time", "retainer"],
      required: true,
    },
    message: { type: String, required: true, trim: true, maxlength: 6000 },
    referenceLinks: { type: String, trim: true, maxlength: 1000, default: "" },
    status: {
      type: String,
      enum: ["unread", "read", "in-discussion", "closed"],
      default: "unread",
    },
    ip: { type: String },
    userAgent: { type: String },
  },
  { timestamps: true }
);

HireSchema.index({ createdAt: -1 });

export const Hire: Model<IHire> = models.Hire || model<IHire>("Hire", HireSchema);
