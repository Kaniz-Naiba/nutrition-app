import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import MealPlan from "@/models/MealPlan";

export async function GET(req) {
  await dbConnect();
  const nutritionistId = req.nextUrl.searchParams.get("id");
  const plans = await MealPlan.find({ nutritionist: nutritionistId });
  return NextResponse.json(plans);
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const plan = await MealPlan.create(body);
  return NextResponse.json(plan, { status: 201 });
}
