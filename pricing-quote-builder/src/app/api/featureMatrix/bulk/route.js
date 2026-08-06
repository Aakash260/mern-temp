import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import FeatureMatrix from "../../../../models/FeatureMatrix";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    if (!Array.isArray(body)) {
      return NextResponse.json(
        {
          success: false,
          message: "Request body must be an array",
        },
        { status: 400 }
      );
    }

    for (const item of body) {
      await FeatureMatrix.findOneAndUpdate(
        {
          tierId: item.tierId,
          featureId: item.featureId,
        },
        {
          availability: item.availability,
          pricingModel:
            item.availability === "Add-on"
              ? item.pricingModel
              : null,
          value:
            item.availability === "Add-on"
              ? item.value
              : null,
        },
        {
          upsert: true,
          new: true,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Feature Matrix saved successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}