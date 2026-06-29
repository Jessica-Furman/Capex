import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { capexFteData } from '../data/capexFteData'

export default function CapexVarianceChart() {
  const [filterNonZero, setFilterNonZero] = useState(false)

  let data = capexFteData.map(emp => ({
    name: emp.name,
    org: emp.supervisoryOrg,
    variance: emp.currentMonthVar,
    plan: emp.fy26CapexPlan,
    actual: emp.jun26CapexPercent,
    dollar: emp.overUnderDollar,
  }))

  if (filterNonZero) {
    data = data.filter(d => d.plan > 0)
  }

  data = data.sort((a, b) => a.variance - b.variance)

  const getColor = (variance) => {
    if (variance < -40) return '#991b1b'
    if (variance < -20) return '#dc2626'
    if (variance < -10) return '#f97316'
    if (variance < 0) return '#fbbf24'
    return '#22c55e'
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-slate-900 border border-slate-600 rounded p-3 text-white text-sm">
          <p className="font-bold">{data.name}</p>
          <p className="text-slate-300">{data.org}</p>
          <p className="mt-2">Plan: {data.plan.toFixed(1)}%</p>
          <p>Actual: {data.actual.toFixed(1)}%</p>
          <p>Variance: {data.variance.toFixed(1)}%</p>
          <p className="text-red-400 font-semibold">Impact: ${(data.dollar / 1000).toFixed(1)}K</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="chart-container">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">CAPEX Variance by Employee</h2>
        <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={filterNonZero}
            onChange={(e) => setFilterNonZero(e.target.checked)}
            className="rounded"
          />
          Show only employees with plan &gt;0%
        </label>
      </div>

      <div className="bg-slate-800 rounded p-4 overflow-x-auto">
        <ResponsiveContainer width="100%" height={600}>
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 250, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis type="number" stroke="#94a3b8" />
            <YAxis type="category" dataKey="name" width={240} tick={{ fontSize: 12, fill: '#cbd5e1' }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="variance" fill="#3b82f6">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.variance)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-5 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-900 rounded" />
          <span className="text-slate-300">Critical (&lt;-40%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-600 rounded" />
          <span className="text-slate-300">Severe (-40% to -20%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-500 rounded" />
          <span className="text-slate-300">High (-20% to -10%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-400 rounded" />
          <span className="text-slate-300">Moderate (-10% to 0%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded" />
          <span className="text-slate-300">On Target (≥0%)</span>
        </div>
      </div>
    </div>
  )
}
