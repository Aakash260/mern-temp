import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Feature from "../../../models/Feature";
 
export async function GET() {
  try {
    await connectDB();

    const features = await Feature.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: features,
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

 
export async function POST(request) {
  try {
    await connectDB();

    const { name } = await request.json();

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          message: "Feature name is required",
        },
        { status: 400 }
      );
    }

    const feature = await Feature.create({ name });

    return NextResponse.json(
      {
        success: true,
        data: feature,
      },
      { status: 201 }
    );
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