'use client'
import { useState } from 'react'


export default function Page(){
const [file, setFile] = useState(null)
return (
<section>
<h1 className="text-2xl font-bold">Bulk Upload & Analysis</h1>
<input type="file" onChange={e=>setFile(e.target.files?.[0] ?? null)} className="mt-3" />
<p className="mt-2 text-sm text-gray-600">This page accepts CSV uploads and runs a server-side analysis (stub).</p>
</section>
)
}