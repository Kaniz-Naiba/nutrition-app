"use client";
import { useEffect, useState } from "react";

export default function AdminReviewPage() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch("/api/foods")
      .then(res => res.json())
      .then(data => setFoods(data));
  }, []);

  const approveFood = (id) => {
    alert(`Food with ID ${id} approved! (mock action)`);
    // Here you could PATCH the food item with an "approved: true" field
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Content Review & Approval</h1>
      <ul className="space-y-2">
        {foods.map(food => (
          <li key={food._id} className="flex justify-between border p-2 rounded">
            <span>{food.name} - {food.calories} cal</span>
            <button
              onClick={() => approveFood(food._id)}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Approve
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
