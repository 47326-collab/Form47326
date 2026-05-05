import mongoose, { Schema, models, model } from "mongoose";

const RegistrationSchema = new Schema(
  {
    email: { type: String, required: true, index: true },
    fullName: { type: String, required: true },
    education: { type: String, required: true },
    profession: { type: String, required: true },
    purpose: { type: String, required: true },
    interest_admission: { type: Boolean, default: false },
    interest_sourcing: { type: Boolean, default: false },
    fileName: { type: String },
    fileType: { type: String },
    fileData: { type: Buffer },
    fileUrl: { type: String },
  },
  { timestamps: true },
);

const Registration =
  models.Registration || model("Registration", RegistrationSchema);
export default Registration;
