"use client";
import { useEffect, useState } from "react";

export default function AdminDatabasePage() {
  const [foods, setFoods] = useState([]);
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");

  // Fetch all foods
  useEffect(() => {
    fetch("/api/foods")
      .then(res => res.json())
      .then(data => setFoods(data));
  }, []);

  // Add new food
  const addFood = async () => {
    const res = await fetch("/api/foods", {
      method: "POST",
      body: JSON.stringify({ name, calories }),
    });
    if (res.ok) {
      const newFood = await res.json();
      setFoods([...foods, newFood]);
      setName("");
      setCalories("");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Food Database Management</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          placeholder="Food Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="border p-2"
          placeholder="Calories"
          type="number"
          value={calories}
          onChange={e => setCalories(e.target.value)}
        />
        <button
          onClick={addFood}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="list-disc pl-6">
        {foods.map(food => (
          <li key={food._id}>
            {food.name} - {food.calories} cal
          </li>
        ))}
      </ul>
    </div>
  );
}
