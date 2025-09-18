'use client'
import { useEffect, useState } from 'react'


export default function Page(){
const [fav, setFav] = useState([])
useEffect(()=>{
const raw = localStorage.getItem('niwa-favs')
if(raw) setFav(JSON.parse(raw))
},[])


return (
<section>
<h1 className="text-2xl font-bold mb-4">Favorites & History</h1>
{fav.length === 0 ? <p className="text-gray-500">No favorites yet.</p> : (
<ul className="space-y-2">{fav.map(f=> <li key={f.id} className="p-2 bg-white rounded">{f.name}</li>)}</ul>
)}
</section>
)
}