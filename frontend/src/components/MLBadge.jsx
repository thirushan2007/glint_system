const RISK_CONFIG = {
  Low: {
    bg: 'bg-emerald-500/15',
    border: 'border-emerald-500/40',
    text: 'text-emerald-400',
    ring: 'ring-emerald-500/20',
    icon: '🟢',
    desc: 'Texts appear to be original with minimal overlap.',
  },
  Medium: {
    bg: 'bg-amber-500/15',
    border: 'border-amber-500/40',
    text: 'text-amber-400',
    ring: 'ring-amber-500/20',
    icon: '🟡',
    desc: 'Moderate similarity detected. Review recommended.',
  },
  High: {
    bg: 'bg-red-500/15',
    border: 'border-red-500/40',
    text: 'text-red-400',
    ring: 'ring-red-500/20',
    icon: '🔴',
    desc: 'High similarity — potential plagiarism risk.',
  },
}

export default function MLBadge({ riskLabel, finalScore }) {
  const cfg = RISK_CONFIG[riskLabel] ?? RISK_CONFIG['Low']

  return (
    <div
      className={`${cfg.bg} ${cfg.border} border rounded-2xl p-6 ring-1 ${cfg.ring} animate-fade-in`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="text-4xl">{cfg.icon}</span>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400 font-medium mb-1">
              ML Plagiarism Risk
            </p>
            <p className={`text-2xl font-bold ${cfg.text}`}>{riskLabel} Risk</p>
            <p className="text-sm text-slate-400 mt-1">{cfg.desc}</p>
          </div>
        </div>

        <div className="flex-shrink-0 text-center sm:text-right">
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Combined Score</p>
          <p className={`text-5xl font-extrabold ${cfg.text} leading-none`}>
            {finalScore.toFixed(1)}
          </p>
          <p className="text-xs text-slate-400 mt-1">out of 100</p>
        </div>
      </div>
    </div>
  )
}
