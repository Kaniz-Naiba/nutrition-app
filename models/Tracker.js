import mongoose from "mongoose";

const TrackerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    foods: [{ type: mongoose.Schema.Types.ObjectId, ref: "Food" }],
    totals: {
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Tracker || mongoose.model("Tracker", TrackerSchema);
