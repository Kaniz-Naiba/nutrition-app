import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Food from "@/models/Food";

// GET all foods
export async function GET() {
  try {
    await dbConnect();
    const foods = await Food.find();
    return NextResponse.json(foods);
  } catch (err) {
    console.error("GET /foods error:", err);
    return NextResponse.json({ error: "Failed to fetch foods" }, { status: 500 });
  }
}

// POST new food
export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    if (!body.name) {
      return NextResponse.json({ error: "Food name is required" }, { status: 400 });
    }
    const newFood = await Food.create(body);
    return NextResponse.json(newFood, { status: 201 });
  } catch (err) {
    console.error("POST /foods error:", err);
    return NextResponse.json({ error: "Failed to create food" }, { status: 500 });
  }
}

// PUT update food
export async function PUT(req) {
  try {
    await dbConnect();
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ error: "Food ID is required" }, { status: 400 });
    }
    const updatedFood = await Food.findByIdAndUpdate(body.id, body, { new: true });
    if (!updatedFood) {
      return NextResponse.json({ error: "Food not found" }, { status: 404 });
    }
    return NextResponse.json(updatedFood);
  } catch (err) {
    console.error("PUT /foods error:", err);
    return NextResponse.json({ error: "Failed to update food" }, { status: 500 });
  }
}

// DELETE food
export async function DELETE(req) {
  try {
    await dbConnect();
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Food ID is required" }, { status: 400 });
    }
    const deletedFood = await Food.findByIdAndDelete(id);
    if (!deletedFood) {
      return NextResponse.json({ error: "Food not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Food deleted" });
  } catch (err) {
    console.error("DELETE /foods error:", err);
    return NextResponse.json({ error: "Failed to delete food" }, { status: 500 });
  }
}
