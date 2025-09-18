"use client";
import { useEffect, useState } from "react";

export default function AdminSystemPage() {
  const [stats, setStats] = useState({ users: 0, foods: 0 });

  useEffect(() => {
    async function fetchStats() {
      const users = await fetch("/api/admin").then(res => res.json());
      const foods = await fetch("/api/foods").then(res => res.json());
      setStats({ users: users.length, foods: foods.length });
    }
    fetchStats();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">System Analytics</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-100 p-4 rounded shadow">
          <h2 className="font-semibold">Total Users</h2>
          <p className="text-2xl">{stats.users}</p>
        </div>
        <div className="bg-green-100 p-4 rounded shadow">
          <h2 className="font-semibold">Total Foods</h2>
          <p className="text-2xl">{stats.foods}</p>
        </div>
      </div>
    </div>
  );
}
