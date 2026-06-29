import { useState } from 'react'
import { capexFteData, getEmployeesByDepartment } from '../data/capexFteData'

export default function EmployeeTable({ selectedDept, setSelectedDept }) {
  const [sortBy, setSortBy] = useState('variance')
  const [sortDesc, setSortDesc] = useState(true)

  const depts = getEmployeesByDepartment()
  let filtered = selectedDept ? depts[selectedDept] : capexFteData

  const sortedData = [...filtered].sort((a, b) => {
    let aVal, bVal

    if (sortBy === 'variance') {
      aVal = a.currentMonthVar
      bVal = b.currentMonthVar
    } else if (sortBy === 'dollar') {
      aVal = a.overUnderDollar
      bVal = b.overUnderDollar
    } else if (sortBy === 'plan') {
      aVal = a.fy26CapexPlan
      bVal = b.fy26CapexPlan
    } else if (sortBy === 'actual') {
      aVal = a.jun26CapexPercent
      bVal = b.jun26CapexPercent
    }

    return sortDesc ? aVal - bVal : bVal - aVal
  })

  const getStatusIcon = (variance) => {
    if (variance < -15) return { icon: '✕', color: 'text-red-400', label: 'Missed' }
    if (variance < 0) return { icon: '⚠', color: 'text-yellow-400', label: 'Close' }
    return { icon: '✓', color: 'text-green-400', label: 'On Target' }
  }

  const getRowColor = (variance) => {
    if (variance > -5) return 'bg-green-950 hover:bg-green-900'
    if (variance > -15) return 'bg-yellow-950 hover:bg-yellow-900'
    return 'bg-red-950 hover:bg-red-900'
  }

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortDesc(!sortDesc)
    } else {
      setSortBy(column)
      setSortDesc(true)
    }
  }

  return (
    <div className="chart-container">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">
          Employee Details {selectedDept && `- ${selectedDept}`}
        </h2>
        <p className="text-slate-400 mt-2">Sort by any column • Click to filter department</p>
      </div>

      <div className="bg-slate-800 rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-900 border-b border-slate-700">
              <th className="px-4 py-3 text-left text-slate-300 font-semibold cursor-pointer hover:text-white"
                onClick={() => handleSort('name')}>
                Name {sortBy === 'name' && (sortDesc ? '↓' : '↑')}
              </th>
              <th className="px-4 py-3 text-left text-slate-300 font-semibold cursor-pointer hover:text-white"
                onClick={() => handleSort('plan')}>
                FY26 Plan {sortBy === 'plan' && (sortDesc ? '↓' : '↑')}
              </th>
              <th className="px-4 py-3 text-left text-slate-300 font-semibold cursor-pointer hover:text-white"
                onClick={() => handleSort('actual')}>
                Jun Actual {sortBy === 'actual' && (sortDesc ? '↓' : '↑')}
              </th>
              <th className="px-4 py-3 text-left text-slate-300 font-semibold cursor-pointer hover:text-white"
                onClick={() => handleSort('variance')}>
                Variance {sortBy === 'variance' && (sortDesc ? '↓' : '↑')}
              </th>
              <th className="px-4 py-3 text-left text-slate-300 font-semibold cursor-pointer hover:text-white"
                onClick={() => handleSort('dollar')}>
                $ Impact {sortBy === 'dollar' && (sortDesc ? '↓' : '↑')}
              </th>
              <th className="px-4 py-3 text-center text-slate-300 font-semibold">Status</th>
              <th className="px-4 py-3 text-left text-slate-300 font-semibold text-xs">5-Month Trend</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((emp, idx) => {
              const status = getStatusIcon(emp.currentMonthVar)
              const trend = [emp.jan, emp.feb, emp.mar, emp.apr, emp.may, emp.jun26CapexPercent].filter(
                v => v !== null
              )

              return (
                <tr
                  key={emp.id}
                  className={`border-b border-slate-700 transition-colors ${getRowColor(
                    emp.currentMonthVar
                  )}`}
                >
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelectedDept(emp.supervisoryOrg)}
                      className="font-semibold text-blue-400 hover:text-blue-300 text-left"
                      title="Click to filter by department"
                    >
                      {emp.name}
                    </button>
                    <div className="text-xs text-slate-400">{emp.supervisoryOrg}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-200">{emp.fy26CapexPlan.toFixed(1)}%</td>
                  <td className="px-4 py-3 text-slate-200">{emp.jun26CapexPercent.toFixed(1)}%</td>
                  <td className="px-4 py-3">
                    <span
                      className={`font-semibold ${
                        emp.currentMonthVar >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {emp.currentMonthVar > 0 ? '+' : ''}{emp.currentMonthVar.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-semibold ${emp.overUnderDollar < 0 ? 'text-red-400' : 'text-green-400'}`}>
                      ${(emp.overUnderDollar / 1000).toFixed(1)}K
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`font-bold text-xl ${status.color}`} title={status.label}>
                      {status.icon}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="flex gap-1">
                      {trend.map((val, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold"
                          style={{
                            backgroundColor:
                              val > 70 ? '#15803d' : val > 40 ? '#eab308' : val > 0 ? '#ea580c' : '#7f1d1d',
                            color: 'white',
                          }}
                        >
                          {val ? Math.round(val) : '—'}
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-xs text-slate-400">
        Showing {sortedData.length} employees {selectedDept && `in ${selectedDept}`}
      </div>
    </div>
  )
}
