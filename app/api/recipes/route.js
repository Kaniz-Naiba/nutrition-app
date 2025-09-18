import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Food from "@/models/Food";

export async function POST(req) {
  try {
    await dbConnect();
    const { recipe } = await req.json();

    if (!recipe || typeof recipe !== "string") {
      return NextResponse.json(
        { error: "Invalid recipe input" },
        { status: 400 }
      );
    }

    // Normalize and split input
    const words = recipe
      .toLowerCase()
      .split(/[\s,.-]+/)
      .map((w) => w.trim())
      .filter(Boolean);

    let totalNutrients = { calories: 0, protein: 0, carbs: 0, fat: 0 };
    let missingFoods = [];

    for (let word of words) {
      // Use case-insensitive regex search to match partial names
      const food = await Food.findOne({ name: { $regex: word, $options: "i" } });

      if (food) {
        totalNutrients.calories += food.calories;
        totalNutrients.protein += food.protein;
        totalNutrients.carbs += food.carbs;
        totalNutrients.fat += food.fat;
      } else {
        missingFoods.push(word);
      }
    }

    return NextResponse.json({ totalNutrients, missingFoods });
  } catch (err) {
    console.error("Recipe Analyzer Error:", err);
    return NextResponse.json(
      { error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
