import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import FeatureMatrix from "../../../models/FeatureMatrix";
import Tier from "../../../models/Tier";
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const data = await FeatureMatrix.create(body);

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const productId = searchParams.get("productId");

    const tiers = await Tier.find({ productId });

    const tierIds = tiers.map((tier) => tier._id);

    const matrix = await FeatureMatrix.find({
      tierId: { $in: tierIds },
    })
      .populate("tierId")
      .populate("featureId");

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
      { status: 500 }
    );
  }
}
