import mongoose from "mongoose";

const MealPlanSchema = new mongoose.Schema(
  {
    nutritionist: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    meals: [
      {
        name: String, // e.g., Breakfast, Lunch
        foods: [{ type: mongoose.Schema.Types.ObjectId, ref: "Food" }],
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.MealPlan || mongoose.model("MealPlan", MealPlanSchema);
