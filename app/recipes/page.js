'use client'
import { useState } from 'react'

export default function RecipeAnalyzer() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function analyze() {
    if (!text.trim()) return
    setLoading(true)
    setResult(null)

    try {
      const res = await fetch('/api/recipes', {
        method: 'POST',
        body: JSON.stringify({ recipe: text }),
        headers: { 'Content-Type': 'application/json' }
      })

      const data = await res.json()
      setResult(data)
    } catch (err) {
      setResult({ error: 'Failed to analyze recipe' })
    }

    setLoading(false)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex flex-col justify-center items-center bg-green-50 p-6">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-green-700 text-center">
          Recipe Analyzer
        </h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your recipe here..."
          className="w-full max-w-3xl p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-800"
          rows={6}
        />

        <div className="mt-4 flex justify-center">
          <button
            onClick={analyze}
            disabled={loading}
            className={`px-6 py-3 rounded-lg font-semibold text-white transition transform ${
              loading
                ? 'bg-green-300 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700 hover:scale-105'
            }`}
          >
            {loading ? 'Analyzing...' : 'Analyze Recipe'}
          </button>
        </div>

        {result && (
          <div className="mt-6 max-w-3xl w-full">
            {result.error ? (
              <p className="text-red-600">{result.error}</p>
            ) : (
              <div className="bg-white p-4 rounded-lg shadow-md text-gray-800">
                <h3 className="font-bold mb-2">Total Nutrients:</h3>
                <pre>{JSON.stringify(result.totalNutrients, null, 2)}</pre>
                {result.missingFoods && result.missingFoods.length > 0 && (
                  <p className="mt-2 text-yellow-700">
                    Missing foods in database: {result.missingFoods.join(", ")}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
