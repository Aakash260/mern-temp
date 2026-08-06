import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import FeatureMatrix from "../../../../models/FeatureMatrix";

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const tierId = searchParams.get("tierId");

    if (!tierId) {
      return NextResponse.json(
        {
          success: false,
          message: "Tier Id is required",
        },
        { status: 400 }
      );
    }

    const matrix = await FeatureMatrix.find({
      tierId,
    })
      .populate("featureId")
      .populate("tierId");

    return NextResponse.json({
      success: true,
      data: matrix,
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