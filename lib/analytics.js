import { calculateNutrients } from "./nutrition.js";

// Generate a simple nutrition report
export function generateReport(user, foods) {
  const totals = calculateNutrients(foods);

  return {
    user: user.name,
    date: new Date().toISOString(),
    totals,
    summary: `Daily intake: ${totals.calories} kcal, Protein: ${totals.protein} g, Carbs: ${totals.carbs} g, Fat: ${totals.fat} g.`,
  };
}

// Simple deficiency alerts
export function checkDeficiency(nutrients) {
  const alerts = [];

  if (nutrients.protein < 20) alerts.push("Low protein intake");
  if (nutrients.calories < 1200) alerts.push("Calorie intake too low");
  if (nutrients.fat > 100) alerts.push("Excess fat intake");

  return alerts;
}
