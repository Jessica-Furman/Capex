import { investmentStalenessData, getStalenessCategory, calculateStalenessStats } from '../data/investmentStaleness'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useState } from 'react'

export default function InvestmentStaleness() {
  const [sortBy, setSortBy] = useState('daysOld')
  const [sortDesc, setSortDesc] = useState(true)

  const stats = calculateStalenessStats()

  const statData = [
    { name: 'Current', value: stats.current, color: '#22c55e' },
    { name: 'Aging', value: stats.aging, color: '#eab308' },
    { name: 'Stale', value: stats.stale, color: '#f97316' },
    { name: 'Critical', value: stats.critical, color: '#991b1b' },
  ]

  let sortedData = [...investmentStalenessData]

  if (sortBy === 'daysOld') {
    sortedData.sort((a, b) => (sortDesc ? b.daysOld - a.daysOld : a.daysOld - b.daysOld))
  } else if (sortBy === 'manager') {
    sortedData.sort((a, b) =>
      sortDesc ? b.manager.localeCompare(a.manager) : a.manager.localeCompare(b.manager)
    )
  } else if (sortBy === 'project') {
    sortedData.sort((a, b) =>
      sortDesc ? b.projectName.localeCompare(a.projectName) : a.projectName.localeCompare(b.projectName)
    )
  }

  const handleSort = (col) => {
    if (sortBy === col) {
      setSortDesc(!sortDesc)
    } else {
      setSortBy(col)
      setSortDesc(true)
    }
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-slate-900 border border-slate-600 rounded p-3 text-white text-sm">
          <p className="font-bold">{data.name}</p>
          <p>{data.value} projects</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-green-900/30 border border-green-700 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-slate-300 text-sm font-semibold mb-2">Current</h3>
          <div className="text-3xl font-bold text-green-300">{stats.current}</div>
          <p className="text-slate-400 text-xs mt-1">0–7 days</p>
        </div>
        <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-slate-300 text-sm font-semibold mb-2">Aging</h3>
          <div className="text-3xl font-bold text-yellow-300">{stats.aging}</div>
          <p className="text-slate-400 text-xs mt-1">8–20 days</p>
        </div>
        <div className="bg-orange-900/30 border border-orange-700 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-slate-300 text-sm font-semibold mb-2">Stale</h3>
          <div className="text-3xl font-bold text-orange-300">{stats.stale}</div>
          <p className="text-slate-400 text-xs mt-1">21–30 days</p>
        </div>
        <div className="bg-red-900/30 border border-red-700 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-slate-300 text-sm font-semibold mb-2">Critical</h3>
          <div className="text-3xl font-bold text-red-300">{stats.critical}</div>
          <p className="text-slate-400 text-xs mt-1">30+ days</p>
        </div>
      </div>

      {/* Status Distribution Chart */}
      <div className="chart-container">
        <h2 className="text-2xl font-bold text-white mb-6">Cost Plan Update Status Distribution</h2>
        <div className="bg-slate-800 rounded p-4">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis type="category" dataKey="name" stroke="#94a3b8" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="#3b82f6">
                {statData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detail Table */}
      <div className="chart-container">
        <h2 className="text-2xl font-bold text-white mb-6">Investment Plans by Last Updated Date</h2>

        <div className="bg-slate-800 rounded-lg overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-700">
                <th
                  className="px-4 py-3 text-left text-slate-300 font-semibold cursor-pointer hover:text-white"
                  onClick={() => handleSort('manager')}
                >
                  Manager {sortBy === 'manager' && (sortDesc ? '↓' : '↑')}
                </th>
                <th className="px-4 py-3 text-left text-slate-300 font-semibold">Project ID</th>
                <th
                  className="px-4 py-3 text-left text-slate-300 font-semibold cursor-pointer hover:text-white"
                  onClick={() => handleSort('project')}
                >
                  Project Name {sortBy === 'project' && (sortDesc ? '↓' : '↑')}
                </th>
                <th className="px-4 py-3 text-left text-slate-300 font-semibold">Plan Name</th>
                <th className="px-4 py-3 text-left text-slate-300 font-semibold">Last Updated</th>
                <th
                  className="px-4 py-3 text-left text-slate-300 font-semibold cursor-pointer hover:text-white"
                  onClick={() => handleSort('daysOld')}
                >
                  Age (Days) {sortBy === 'daysOld' && (sortDesc ? '↓' : '↑')}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((plan) => {
                const category = getStalenessCategory(plan.daysOld)
                return (
                  <tr key={`${plan.manager}-${plan.projectId}`} className={`${category.color} border-b border-slate-700 hover:opacity-80`}>
                    <td className="px-4 py-3 text-slate-200 font-semibold text-sm">{plan.manager}</td>
                    <td className="px-4 py-3 text-slate-400 text-xs font-mono">{plan.projectId}</td>
                    <td className="px-4 py-3 text-slate-200 text-sm max-w-xs truncate" title={plan.projectName}>
                      {plan.projectName}
                    </td>
                    <td className="px-4 py-3 text-slate-300 text-xs">{plan.planName}</td>
                    <td className="px-4 py-3 text-slate-300 text-sm">{plan.lastUpdated}</td>
                    <td className={`px-4 py-3 font-bold ${category.textColor}`}>{plan.daysOld}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-4 p-4 bg-slate-800 rounded border border-slate-600">
          <p className="text-slate-300 text-sm">
            <span className="font-semibold">Action Required:</span> Cost plans older than 30 days should
            be updated to reflect current project status and forecasts.
          </p>
        </div>
      </div>
    </div>
  )
}
