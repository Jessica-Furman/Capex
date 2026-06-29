import { useState } from 'react'
import { missingTimesheetData, calculateMissingTimesheetStats, getMissingByTeam } from '../data/missingTimesheets'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function MissingTimesheetGrid() {
  const [selectedTeam, setSelectedTeam] = useState(null)

  const stats = calculateMissingTimesheetStats()
  const missingByTeam = getMissingByTeam()

  let filtered = selectedTeam ? missingTimesheetData.filter(r => r.team === selectedTeam) : missingTimesheetData

  const teamData = Object.entries(missingByTeam)
    .map(([team, count]) => ({
      name: team,
      missing: count,
    }))
    .sort((a, b) => b.missing - a.missing)

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-slate-900 border border-slate-600 rounded p-2 text-white text-sm">
          <p className="font-bold">{data.name}</p>
          <p>Missing slots: {data.missing}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-red-900/30 border border-red-700 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-slate-300 text-sm font-semibold mb-2">Total Missing Slots</h3>
          <div className="text-4xl font-bold text-red-300">{stats.totalMissingSlots}</div>
          <p className="text-slate-400 text-sm mt-1">out of {stats.totalResources * 4} total</p>
        </div>
        <div className="bg-orange-900/30 border border-orange-700 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-slate-300 text-sm font-semibold mb-2">Resources Affected</h3>
          <div className="text-4xl font-bold text-orange-300">{stats.resourcesWithMissing}</div>
          <p className="text-slate-400 text-sm mt-1">of {stats.totalResources} total resources</p>
        </div>
        <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-slate-300 text-sm font-semibold mb-2">Coverage Rate</h3>
          <div className="text-4xl font-bold text-blue-300">
            {((1 - stats.totalMissingSlots / (stats.totalResources * 4)) * 100).toFixed(1)}%
          </div>
          <p className="text-slate-400 text-sm mt-1">timesheets submitted</p>
        </div>
      </div>

      {/* Missing by Team Chart */}
      <div className="chart-container">
        <h2 className="text-2xl font-bold text-white mb-6">Missing Timesheet Count by Team</h2>
        <div className="bg-slate-800 rounded p-4">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={teamData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={100}
                tick={{ fontSize: 11, fill: '#cbd5e1' }}
              />
              <YAxis stroke="#94a3b8" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="missing" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="chart-container">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Timesheet Submission Heatmap</h2>
          <button
            onClick={() => setSelectedTeam(null)}
            className={`px-4 py-2 rounded text-sm ${
              selectedTeam === null
                ? 'bg-blue-600 text-white'
                : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
            }`}
          >
            All Teams
          </button>
        </div>

        <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3 max-h-80 overflow-y-auto">
          {teamData.map((team) => (
            <button
              key={team.name}
              onClick={() => setSelectedTeam(team.name)}
              className={`px-3 py-2 rounded text-left text-sm transition-colors ${
                selectedTeam === team.name
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
              }`}
            >
              <div className="font-semibold line-clamp-2">{team.name}</div>
              <div className="text-xs mt-1">{team.missing} missing</div>
            </button>
          ))}
        </div>

        <div className="bg-slate-800 rounded p-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left px-4 py-2 text-slate-300 font-semibold w-48">Resource</th>
                {stats.weeks.map((week) => (
                  <th key={week} className="text-center px-2 py-2 text-slate-300 font-semibold text-xs">
                    {week}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((resource) => (
                <tr key={resource.name} className="border-t border-slate-700 hover:bg-slate-700">
                  <td className="px-4 py-3 text-slate-200 text-sm">
                    <div>{resource.name}</div>
                    <div className="text-xs text-slate-400">{resource.team}</div>
                  </td>
                  {stats.weeks.map((week) => (
                    <td key={week} className="text-center px-2 py-3">
                      <div
                        className={`w-8 h-8 rounded mx-auto flex items-center justify-center text-xs font-bold ${
                          resource.weeks[week]
                            ? 'bg-green-700 text-green-100'
                            : 'bg-red-700 text-red-100'
                        }`}
                        title={`${resource.name} ${week}: ${resource.weeks[week] ? 'Submitted' : 'Missing'}`}
                      >
                        {resource.weeks[week] ? '✓' : '✕'}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="p-4 bg-slate-800 rounded border border-slate-600 text-slate-300 text-sm">
        <p>
          <span className="inline-block w-6 h-6 bg-green-700 rounded mr-2"></span>
          <span className="font-semibold">Green:</span> Timesheet submitted
        </p>
        <p className="mt-2">
          <span className="inline-block w-6 h-6 bg-red-700 rounded mr-2"></span>
          <span className="font-semibold">Red:</span> Timesheet missing
        </p>
      </div>
    </div>
  )
}
