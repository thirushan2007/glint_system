import { useState, useRef } from 'react'
import axios from 'axios'
import FileUpload from './components/FileUpload'
import ResultCard from './components/ResultCard'
import PerfChart from './components/PerfChart'

const API_URL = 'http://localhost:8000'

export default function App() {
  const [fileA, setFileA] = useState(null)
  const [fileB, setFileB] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const resultRef = useRef(null)

  const handleSubmit = async () => {
    if (!fileA || !fileB) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('file_a', fileA)
      formData.append('file_b', fileB)

      const { data } = await axios.post(`${API_URL}/compare`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setResult(data)
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.message ||
        'An unexpected error occurred. Is the backend running?'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 flex items-center justify-center shadow-lg text-lg">
              🔍
            </div>
            <div>
              <h1 className="text-base font-bold text-white leading-tight tracking-tight">
                File Similarity Detection
              </h1>
              <p className="text-xs text-slate-400 leading-none mt-0.5">
                DAA · OS · ML
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {['Rabin-Karp', 'KMP', 'LCS', 'TF-IDF', 'mmap', 'threading'].map((tag) => (
              <span
                key={tag}
                className="tag bg-slate-800 text-slate-400 border border-slate-700/50 text-[10px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── Main ────────────────────────────────────────────── */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        {/* Hero */}
        <div className="text-center space-y-3 pb-4">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-brand-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Detect File Similarity
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto">
            Upload two text files and get a deep analysis using string-matching algorithms,
            OS-level file I/O, and machine-learning cosine similarity.
          </p>
        </div>

        {/* Upload Card */}
        <FileUpload
          fileA={fileA}
          fileB={fileB}
          setFileA={setFileA}
          setFileB={setFileB}
          onSubmit={handleSubmit}
          loading={loading}
        />

        {/* Error */}
        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-700/40 bg-red-900/20 p-4 text-sm text-red-300 animate-fade-in">
            <span className="text-lg">⚠️</span>
            <div>
              <p className="font-semibold mb-0.5">Error</p>
              <p className="text-red-300/80">{error}</p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && (
          <div ref={resultRef} className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
              <span className="text-xs text-slate-500 uppercase tracking-widest font-medium">
                Analysis Results
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            </div>

            <ResultCard result={result} />
            <PerfChart rkTimeMs={result.rk_time_ms} kmpTimeMs={result.kmp_time_ms} />

            {/* Subject Map */}
            <div className="glass-card p-6">
              <h3 className="font-semibold text-slate-200 text-sm uppercase tracking-wide mb-4">
                Subject Layer Map
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {[
                  {
                    subject: 'DAA',
                    color: 'brand',
                    items: ['Rabin-Karp rolling hash', 'KMP with LPS array', 'LCS dynamic programming'],
                    score: `${result.daa_score.toFixed(1)}%`,
                  },
                  {
                    subject: 'OS',
                    color: 'cyan',
                    items: ['mmap file reading', 'threading concurrency', 'heapq job scheduler'],
                    score: '✓ Active',
                  },
                  {
                    subject: 'ML',
                    color: 'violet',
                    items: ['TF-IDF vectorisation', 'Cosine similarity', 'Threshold classifier'],
                    score: result.ml_cosine.toFixed(4),
                  },
                ].map(({ subject, color, items, score }) => (
                  <div key={subject} className={`rounded-xl border border-${color}-700/30 bg-${color}-900/15 p-4`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`font-bold text-${color}-400 text-base`}>{subject}</span>
                      <span className={`text-${color}-300 font-mono font-semibold`}>{score}</span>
                    </div>
                    <ul className="space-y-1">
                      {items.map((item) => (
                        <li key={item} className="text-slate-400 flex items-center gap-1.5">
                          <span className={`text-${color}-500`}>•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-slate-800/50 mt-16">
        <div className="max-w-5xl mx-auto px-6 py-6 text-center text-xs text-slate-600">
          File Similarity Detection System · DAA + OS + ML College Project · FastAPI + React
        </div>
      </footer>
    </div>
  )
}
