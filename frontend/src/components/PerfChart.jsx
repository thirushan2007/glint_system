import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card px-4 py-3 text-sm">
        <p className="font-semibold text-slate-200">{label}</p>
        <p className="text-brand-400 mt-1">
          {payload[0].value.toFixed(4)} ms
        </p>
      </div>
    )
  }
  return null
}

export default function PerfChart({ rkTimeMs, kmpTimeMs }) {
  const data = [
    { name: 'Rabin-Karp', time: rkTimeMs, color: '#6366f1' },
    { name: 'KMP', time: kmpTimeMs, color: '#8b5cf6' },
  ]

  const faster = rkTimeMs <= kmpTimeMs ? 'Rabin-Karp' : 'KMP'

  return (
    <div className="glass-card p-6 space-y-4 animate-slide-up">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-slate-100">Algorithm Performance Comparison</h3>
          <p className="text-sm text-slate-400 mt-0.5">
            Execution time measured with <code className="text-brand-400 text-xs">time.perf_counter()</code>
          </p>
        </div>
        <span className="tag bg-brand-900/50 text-brand-300 border border-brand-700/40">
          ⚡ {faster} faster
        </span>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
          barCategoryGap="40%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(148,163,184,0.1)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 500 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v.toFixed(2)}ms`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.08)' }} />
          <Bar dataKey="time" radius={[6, 6, 0, 0]} maxBarSize={80}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} fillOpacity={0.85} />
            ))}
            <LabelList
              dataKey="time"
              position="top"
              formatter={(v) => `${v.toFixed(3)}ms`}
              style={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="bg-slate-800/50 rounded-xl p-3 text-center border border-slate-700/30">
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">Rabin-Karp</p>
          <p className="text-2xl font-bold text-brand-400">{rkTimeMs.toFixed(3)}</p>
          <p className="text-xs text-slate-500">ms · O(n+m) avg</p>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-3 text-center border border-slate-700/30">
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">KMP</p>
          <p className="text-2xl font-bold text-violet-400">{kmpTimeMs.toFixed(3)}</p>
          <p className="text-xs text-slate-500">ms · O(n+m) always</p>
        </div>
      </div>
    </div>
  )
}
