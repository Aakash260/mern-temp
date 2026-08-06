import mongoose from "mongoose";

const featureMatrixSchema = new mongoose.Schema(
  {
    tierId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tier",
      required: true,
    },
    featureId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Feature",
      required: true,
    },
    availability: {
      type: String,
      enum: ["Included", "Add-on", "Not Available"],
      required: true,
    },

    pricingModel: {
      type: String,
      enum: ["Per Seat", "Fixed Monthly", "% of Product Cost"],
      default: null,
    },

    value: {
      type: Number,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const FeatureMatrix =
  mongoose.models.FeatureMatrix ||
  mongoose.model("FeatureMatrix", featureMatrixSchema);

export default FeatureMatrix;
