'use client'
import SearchBar from '../../components/SearchBar'
import FoodCard from '../../components/FoodCard'
import { useState } from 'react'


export default function Page() {
const [results, setResults] = useState([])


async function handleSearch(query) {
if (!query) return
const res = await fetch(`/api/foods?q=${encodeURIComponent(query)}`)
const data = await res.json()
setResults(data)
}


return (
<section>
<h1 className="text-2xl font-bold mb-4">Food Search</h1>
<SearchBar onSearch={handleSearch} />


<div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
{results.length === 0 ? (
<p className="text-sm text-gray-500">No results yet — try searching for "apple" or "chicken".</p>
) : (
results.map(food => <FoodCard key={food.id} food={food} />)
)}
</div>
</section>
)
}