import mongoose from "mongoose";

const tierSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    tier: {
      type: String,
      required: [true, "Tier name is required"],
      trim: true,
    },
    basePrice: {
      type: Number,
      required: [true, "Base price is required"],
      min: 0,
    },
    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Tier = mongoose.models.Tier || mongoose.model("Tier", tierSchema);

export default Tier;