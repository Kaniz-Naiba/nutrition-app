import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Tracker from "@/models/tracker";

export async function GET(req) {
  await dbConnect();
  const userId = req.nextUrl.searchParams.get("userId");
  const tracker = await Tracker.find({ user: userId });
  return NextResponse.json(tracker);
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const newEntry = await Tracker.create(body);
  return NextResponse.json(newEntry, { status: 201 });
}
