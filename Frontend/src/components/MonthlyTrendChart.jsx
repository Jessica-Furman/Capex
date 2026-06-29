import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { capexFteData, getEmployeesByDepartment } from '../data/capexFteData'

export default function MonthlyTrendChart({ selectedDept }) {
  const depts = getEmployeesByDepartment()

  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN']

  let departmentsToShow = selectedDept ? { [selectedDept]: depts[selectedDept] } : depts

  const data = months.map((month, idx) => {
    const point = { month }
    Object.entries(departmentsToShow).forEach(([deptName, employees]) => {
      const monthKey = ['jan', 'feb', 'mar', 'apr', 'may', 'jun'][idx]
      const avgPercent =
        employees
          .filter(e => e[monthKey] !== null && e[monthKey] !== undefined)
          .reduce((sum, e) => sum + e[monthKey], 0) /
          employees.filter(e => e[monthKey] !== null && e[monthKey] !== undefined).length || 0
      point[deptName] = parseFloat(avgPercent.toFixed(1))
    })
    return point
  })

  const colors = [
    '#3b82f6',
    '#10b981',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6',
    '#ec4899',
    '#06b6d4',
    '#14b8a6',
    '#f97316',
    '#6366f1',
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-600 rounded p-3 text-white text-sm">
          <p className="font-bold">{payload[0].payload.month}</p>
          {payload.map((entry, idx) => (
            <p key={idx} style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(1)}%
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="chart-container">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">
          Monthly CAPEX Trend {selectedDept && `- ${selectedDept}`}
        </h2>
        <p className="text-slate-400 mt-2">
          {selectedDept
            ? `Department average CAPEX % by month`
            : 'All departments monthly CAPEX % trend'}
        </p>
      </div>

      <div className="bg-slate-800 rounded p-4">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" label={{ value: 'CAPEX %', angle: -90, position: 'insideLeft' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {Object.entries(departmentsToShow).map(([deptName], idx) => (
              <Line
                key={deptName}
                type="monotone"
                dataKey={deptName}
                stroke={colors[idx % colors.length]}
                strokeWidth={2}
                connectNulls
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 p-4 bg-slate-800 rounded border border-slate-600">
        <p className="text-slate-300 text-sm">
          <span className="font-semibold">Insight:</span> Departments with declining trends should
          implement corrective actions to meet FY26 CAPEX targets.
        </p>
      </div>
    </div>
  )
}
