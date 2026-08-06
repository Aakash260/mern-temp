import mongoose from "mongoose";

const featureSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Feature name is required"],
      trim: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const Feature =
  mongoose.models.Feature || mongoose.model("Feature", featureSchema);

export default Feature;