import { useState } from 'react'
import './App.css'
import KPICards from './components/KPICards'
import CapexVarianceChart from './components/CapexVarianceChart'
import DepartmentRollup from './components/DepartmentRollup'
import MonthlyTrendChart from './components/MonthlyTrendChart'
import EmployeeTable from './components/EmployeeTable'
import MissingTimesheetGrid from './components/MissingTimesheetGrid'
import InvestmentStaleness from './components/InvestmentStaleness'

function App() {
  const [activeTab, setActiveTab] = useState('capex')
  const [selectedDept, setSelectedDept] = useState(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-950 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-white mb-2">CapEx Clarity Dashboard</h1>
          <p className="text-slate-400">Real-time visibility into CAPEX planning vs. actual categorization</p>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-slate-800 border-b border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('capex')}
              className={`py-4 px-2 text-lg font-semibold border-b-2 transition-colors ${
                activeTab === 'capex'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              CAPEX Overview
            </button>
            <button
              onClick={() => setActiveTab('timesheets')}
              className={`py-4 px-2 text-lg font-semibold border-b-2 transition-colors ${
                activeTab === 'timesheets'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              Missing Timesheets
            </button>
            <button
              onClick={() => setActiveTab('staleness')}
              className={`py-4 px-2 text-lg font-semibold border-b-2 transition-colors ${
                activeTab === 'staleness'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              Investment Staleness
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'capex' && (
          <div className="space-y-8">
            <KPICards />
            <CapexVarianceChart />
            <DepartmentRollup selectedDept={selectedDept} setSelectedDept={setSelectedDept} />
            <MonthlyTrendChart selectedDept={selectedDept} />
            <EmployeeTable selectedDept={selectedDept} setSelectedDept={setSelectedDept} />
          </div>
        )}

        {activeTab === 'timesheets' && (
          <div className="space-y-8">
            <MissingTimesheetGrid />
          </div>
        )}

        {activeTab === 'staleness' && (
          <div className="space-y-8">
            <InvestmentStaleness />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-700 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-slate-500 text-sm">
          <p>Data as of June 29, 2026 • Clarity system extract</p>
        </div>
      </footer>
    </div>
  )
}

export default App
