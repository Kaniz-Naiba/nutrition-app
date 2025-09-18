import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";


export async function GET(req) {
  await dbConnect();
  const userId = req.nextUrl.searchParams.get("userId");

  return NextResponse.json(tracker);
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const newEntry = await Tracker.create(body);
  return NextResponse.json(newEntry, { status: 201 });
}
