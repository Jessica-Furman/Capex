import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'
import { getEmployeesByDepartment } from '../data/capexFteData'

export default function DepartmentRollup({ selectedDept, setSelectedDept }) {
  const depts = getEmployeesByDepartment()

  const data = Object.entries(depts).map(([deptName, employees]) => {
    const avgPlan = employees.reduce((sum, e) => sum + e.fy26CapexPlan, 0) / employees.length
    const avgActual = employees.reduce((sum, e) => sum + e.jun26CapexPercent, 0) / employees.length
    const totalDollarGap = employees.reduce((sum, e) => sum + e.overUnderDollar, 0)

    return {
      name: deptName,
      plan: parseFloat(avgPlan.toFixed(1)),
      actual: parseFloat(avgActual.toFixed(1)),
      gap: totalDollarGap,
      employeeCount: employees.length,
    }
  })

  data.sort((a, b) => Math.abs(b.gap) - Math.abs(a.gap))

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const entry = payload[0].payload
      return (
        <div className="bg-slate-900 border border-slate-600 rounded p-3 text-white text-sm">
          <p className="font-bold">{entry.name}</p>
          <p className="text-slate-300">{entry.employeeCount} employees</p>
          <p className="mt-2">Avg Plan: {entry.plan.toFixed(1)}%</p>
          <p>Avg Actual: {entry.actual.toFixed(1)}%</p>
          <p>Gap: {(entry.plan - entry.actual).toFixed(1)}%</p>
          <p className="text-red-400 font-semibold">Total: ${(entry.gap / 1000).toFixed(1)}K</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Department Rollup Chart */}
      <div className="chart-container lg:col-span-2">
        <h2 className="text-2xl font-bold text-white mb-6">Department Performance: Plan vs Actual</h2>
        <div className="bg-slate-800 rounded p-4">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={120}
                tick={{ fontSize: 12, fill: '#cbd5e1' }}
              />
              <YAxis stroke="#94a3b8" label={{ value: 'CAPEX %', angle: -90, position: 'insideLeft' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="plan" fill="#3b82f6" name="FY26 Plan %" />
              <Bar dataKey="actual" fill="#10b981" name="June Actual %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Selection */}
      <div className="chart-container">
        <h3 className="text-xl font-bold text-white mb-4">Click to Filter</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          <button
            onClick={() => setSelectedDept(null)}
            className={`w-full text-left px-4 py-3 rounded transition-colors ${
              selectedDept === null
                ? 'bg-blue-600 text-white'
                : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
            }`}
          >
            All Departments
          </button>
          {data.map((dept) => (
            <button
              key={dept.name}
              onClick={() => setSelectedDept(dept.name)}
              className={`w-full text-left px-4 py-3 rounded transition-colors text-sm ${
                selectedDept === dept.name
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
              }`}
            >
              <div className="font-semibold">{dept.name}</div>
              <div className="text-xs text-slate-400">
                {dept.employeeCount} employees • Gap: ${(dept.gap / 1000).toFixed(0)}K
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Financial Impact by Department */}
      <div className="chart-container">
        <h3 className="text-xl font-bold text-white mb-4">Financial Impact</h3>
        <div className="space-y-3">
          {data.map((dept) => {
            const impactPercent = (Math.abs(dept.gap) / Math.abs(data[0].gap)) * 100
            return (
              <div key={dept.name}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-semibold text-slate-300">{dept.name}</span>
                  <span className="text-sm font-bold text-red-400">
                    ${(dept.gap / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="w-full bg-slate-600 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full transition-all"
                    style={{ width: `${impactPercent}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
