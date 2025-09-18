// Calculate total nutrients from food items
export function calculateNutrients(foods) {
  return foods.reduce(
    (totals, food) => {
      totals.calories += food.calories || 0;
      totals.protein += food.protein || 0;
      totals.carbs += food.carbs || 0;
      totals.fat += food.fat || 0;
      return totals;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

// Recommended Daily Intake (RDI) for a standard adult
export const RDI = {
  calories: 2000,
  protein: 50,
  carbs: 275,
  fat: 70,
};

// Compare intake with RDI
export function compareWithRDI(nutrients) {
  return {
    calories: `${Math.round((nutrients.calories / RDI.calories) * 100)}%`,
    protein: `${Math.round((nutrients.protein / RDI.protein) * 100)}%`,
    carbs: `${Math.round((nutrients.carbs / RDI.carbs) * 100)}%`,
    fat: `${Math.round((nutrients.fat / RDI.fat) * 100)}%`,
  };
}
