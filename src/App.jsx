import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import SymptomTracker from './components/SymptomTracker'
import Reminders from './components/Reminders'
import HealthRecords from './components/HealthRecords'
import HealthSummary from './components/HealthSummary'
import { HealthProvider } from './contexts/HealthContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'symptoms':
        return <SymptomTracker />
      case 'reminders':
        return <Reminders />
      case 'records':
        return <HealthRecords />
      case 'summary':
        return <HealthSummary />
      default:
        return <Dashboard />
    }
  }

  return (
    <HealthProvider>
      <div className="min-h-screen gradient-bg">
        <div className="flex flex-col lg:flex-row max-w-7xl mx-auto">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main className="flex-1 p-4 lg:p-6">
            <div className="animate-fade-in">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </HealthProvider>
  )
}

export default App