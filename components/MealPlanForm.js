"use client";
import { useState } from "react";

export default function MealPlanForm({ onSubmit }) {
  const [meal, setMeal] = useState("");
  const [foods, setFoods] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit({ meal, foods: foods.split(",") });
    setMeal("");
    setFoods("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="Meal Name (e.g., Breakfast)"
        value={meal}
        onChange={(e) => setMeal(e.target.value)}
        className="border p-2 w-full rounded-md"
      />
      <textarea
        placeholder="Foods (comma separated)"
        value={foods}
        onChange={(e) => setFoods(e.target.value)}
        className="border p-2 w-full rounded-md"
      />
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-md">
        Save Meal Plan
      </button>
    </form>
  );
}
