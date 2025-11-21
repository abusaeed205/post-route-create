import { Schema, model } from "mongoose";
import type userType from "./user.interface.js";

// 1. Create a Schema corresponding to the document interface.
const userSchema = new Schema<userType>({
  id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  role: {
    type: String,
    required: true,
    enum: ["user", "student", "instructor", "admin", "superAdmin"],
  },
  isActive: { type: Boolean, required: true },
  createdAt: { type: Date, required: true },
  updatedAt: { type: Date, required: true },
});

export const UserModel = model("users", userSchema);
