import { useState } from 'react'

export default function Main() {
    const [range, setRange] = useState('')
    const [res, setRes] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        const max = Number(range) > 0 ? Number(range) : 10
        setRes(Math.floor(Math.random() * max))
    }

    return (
        <main className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-gray-800 border border-gray-700/80 rounded-2xl shadow-xl p-6 sm:p-8 space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="range-input" className="block text-sm font-medium text-gray-300 mb-1.5">
                            Maximum Range
                        </label>
                        <input id="range-input" type="number" min={1} value={range} placeholder="Default: 10" onChange={(e) => setRange(e.target.value)} className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition" />
                    </div>

                    <button type="submit" className="w-full py-3 px-4 bg-teal-600 hover:bg-teal-500 active:scale-[0.99] text-white font-semibold rounded-xl shadow-md shadow-teal-950/50 transition cursor-pointer">
                        Generate Random Number
                    </button>
                </form>

                <div className="pt-4 border-t border-gray-700/80 text-center">
                    <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                        Result
                    </span>
                    <div className="mt-2 py-4 px-6 bg-gray-900/80 rounded-xl border border-gray-700/50">
                        <span className="text-4xl font-extrabold text-teal-400 tabular-nums">
                            {res !== null ? res : '—'}
                        </span>
                    </div>
                </div>
            </div>
        </main>
    )
}