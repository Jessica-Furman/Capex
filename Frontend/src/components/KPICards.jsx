import { calculateSummaryStats } from '../data/capexFteData'

export default function KPICards() {
  const stats = calculateSummaryStats()

  const cards = [
    {
      title: 'June Financial Gap',
      value: `$${(Math.abs(stats.totalGap) / 1000).toFixed(0)}K`,
      subtitle: 'Under CAPEX plan',
      color: 'bg-red-900/30 border-red-700',
      textColor: 'text-red-300',
      icon: '📉',
    },
    {
      title: 'Employees Below Target',
      value: `${stats.employeesBelow}/${stats.totalEmployees}`,
      subtitle: `${stats.percentBelow}% of workforce`,
      color: 'bg-orange-900/30 border-orange-700',
      textColor: 'text-orange-300',
      icon: '⚠',
    },
    {
      title: 'At Zero CAPEX',
      value: stats.employeesAtZero,
      subtitle: 'Should have >0%',
      color: 'bg-red-900/30 border-red-700',
      textColor: 'text-red-300',
      icon: '❌',
    },
    {
      title: 'Above Target',
      value: stats.employeesAbove,
      subtitle: 'On track or exceeding',
      color: 'bg-green-900/30 border-green-700',
      textColor: 'text-green-300',
      icon: '✓',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`${card.color} border rounded-lg p-6 backdrop-blur-sm transition-all hover:scale-105`}
        >
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-slate-300 text-sm font-semibold">{card.title}</h3>
            <span className="text-2xl">{card.icon}</span>
          </div>
          <div className={`text-4xl font-bold ${card.textColor} mb-2`}>
            {card.value}
          </div>
          <p className="text-slate-400 text-sm">{card.subtitle}</p>
        </div>
      ))}
    </div>
  )
}
