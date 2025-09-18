import mongoose from "mongoose";

const ReportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // researcher/admin
    totals: {
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    },
    summary: String,
    alerts: [String],
  },
  { timestamps: true }
);

export default mongoose.models.Report || mongoose.model("Report", ReportSchema);
