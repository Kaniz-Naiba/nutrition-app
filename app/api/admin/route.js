import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";

// Admin role: manage users & roles
export async function GET() {
  await dbConnect();
  const users = await User.find();
  return NextResponse.json(users);
}

export async function PUT(req) {
  await dbConnect();
  const body = await req.json();
  const updatedUser = await User.findByIdAndUpdate(body.id, { role: body.role }, { new: true });
  return NextResponse.json(updatedUser);
}
