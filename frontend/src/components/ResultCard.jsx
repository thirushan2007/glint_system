import MLBadge from './MLBadge'

const WEIGHT_STYLE = {
  high:   { bg: 'bg-red-900/40',    text: 'text-red-400',    border: 'border-red-700/40',    label: 'HIGH' },
  medium: { bg: 'bg-amber-900/40',  text: 'text-amber-400',  border: 'border-amber-700/40',  label: 'MED'  },
  low:    { bg: 'bg-slate-800/60',  text: 'text-slate-400',  border: 'border-slate-700/40',  label: 'LOW'  },
}

const MiniBar = ({ value, label, color }) => (
  <div className="flex items-center gap-3">
    <span className="text-xs text-slate-400 w-28 shrink-0">{label}</span>
    <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-700 ${color}`}
        style={{ width: `${Math.min(value * 100, 100).toFixed(1)}%` }}
      />
    </div>
    <span className="text-xs font-mono text-slate-300 w-12 text-right">
      {(value * 100).toFixed(1)}%
    </span>
  </div>
)

export default function ResultCard({ result }) {
  const {
    daa_score,
    ml_cosine,
    lcs_score,
    final_score,
    risk_label,
    matched_chunks,
    vocab_overlap,
  } = result

  return (
    <div className="space-y-5 animate-slide-up">
      {/* ── Metric Tiles ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="metric-tile">
          <span className="metric-label">DAA Score</span>
          <span className="metric-value text-brand-400">{daa_score.toFixed(1)}%</span>
          <span className="text-xs text-slate-500">Rabin-Karp shingle matches</span>
        </div>
        <div className="metric-tile">
          <span className="metric-label">ML Cosine</span>
          <span className="metric-value text-violet-400">{ml_cosine.toFixed(4)}</span>
          <span className="text-xs text-slate-500">TF-IDF vector similarity</span>
        </div>
        <div className="metric-tile">
          <span className="metric-label">Final Score</span>
          <span className="metric-value text-cyan-400">{final_score.toFixed(1)}%</span>
          <span className="text-xs text-slate-500">0.6×DAA + 0.4×ML</span>
        </div>
      </div>

      {/* ── ML Badge ─────────────────────────────────────────── */}
      <MLBadge riskLabel={risk_label} finalScore={final_score} />

      {/* ── Algorithm Breakdown Bars ─────────────────────────── */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="font-semibold text-slate-200 text-sm uppercase tracking-wide">
          Algorithm Breakdown
        </h3>
        <div className="space-y-3">
          <MiniBar
            label="TF-IDF Cosine"
            value={ml_cosine}
            color="bg-violet-500"
          />
          <MiniBar
            label="Vocab Overlap"
            value={vocab_overlap}
            color="bg-cyan-500"
          />
          <MiniBar
            label="LCS Score"
            value={lcs_score}
            color="bg-brand-500"
          />
        </div>
        <div className="text-xs text-slate-500 pt-1">
          Vocab overlap: Jaccard similarity on unique word sets
        </div>
      </div>

      {/* ── Matched Chunks ────────────────────────────────────── */}
      {matched_chunks && matched_chunks.length > 0 && (
        <div className="glass-card p-6 space-y-3">
          <h3 className="font-semibold text-slate-200 text-sm uppercase tracking-wide">
            Matched Text Chunks{' '}
            <span className="text-slate-500 font-normal normal-case ml-1">
              ({matched_chunks.length} shingles)
            </span>
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {matched_chunks.map((chunk, i) => {
              const ws = WEIGHT_STYLE[chunk.weight] ?? WEIGHT_STYLE.low
              return (
                <div
                  key={i}
                  className={`flex items-start gap-3 rounded-lg px-3 py-2.5 border ${ws.bg} ${ws.border}`}
                >
                  <span className={`tag ${ws.bg} ${ws.text} ${ws.border} border mt-0.5 shrink-0`}>
                    {ws.label}
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed font-mono">
                    "{chunk.text}"
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {matched_chunks && matched_chunks.length === 0 && (
        <div className="glass-card p-6 text-center text-slate-400 text-sm">
          No matching text chunks found — files appear to be original.
        </div>
      )}
    </div>
  )
}
