"use client";
import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search food..."
        className="px-3 py-2 border rounded-md w-full"
      />
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-md">
        Search
      </button>
    </form>
  );
}
