import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Tier from "../../../models/Tier";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const tier = await Tier.create(body);

    return NextResponse.json({
      success: true,
      data: tier,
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

    const query = productId ? { productId } : {};

    const tiers = await Tier.find(query).populate("productId");

    return NextResponse.json({
      success: true,
      data: tiers,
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
