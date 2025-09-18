import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Food from "@/models/Food";
import Report from "@/models/Report";

// Example: run analytics or fetch reports
export async function GET(req) {
  await dbConnect();
  const type = req.nextUrl.searchParams.get("type");

  if (type === "reports") {
    const reports = await Report.find();
    return NextResponse.json(reports);
  }

  const foods = await Food.find();
  return NextResponse.json(foods);
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const newReport = await Report.create(body);
  return NextResponse.json(newReport, { status: 201 });
}
