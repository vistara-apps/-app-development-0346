import React from 'react'
import { useHealth } from '../contexts/HealthContext'
import { Activity, Calendar, FileText, TrendingUp } from 'lucide-react'
import SymptomChart from './SymptomChart'

const Dashboard = () => {
  const { symptoms, reminders, healthRecords } = useHealth()

  const stats = [
    {
      title: 'Symptoms Logged',
      value: symptoms.length,
      icon: Activity,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Active Reminders',
      value: reminders.filter(r => r.isEnabled).length,
      icon: Calendar,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Health Records',
      value: healthRecords.length,
      icon: FileText,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'This Week Logs',
      value: symptoms.filter(s => {
        const weekAgo = new Date()
        weekAgo.setDate(weekAgo.getDate() - 7)
        return new Date(s.timestamp) > weekAgo
      }).length,
      icon: TrendingUp,
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const recentSymptoms = symptoms.slice(0, 3)

  return (
    <div className="space-y-6">
      <div className="text-white">
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-white/70">Your health overview at a glance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 card-hover">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-medium">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Symptom Trends Chart */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">Symptom Trends</h3>
          <SymptomChart />
        </div>

        {/* Recent Activity */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Symptoms</h3>
          <div className="space-y-3">
            {recentSymptoms.length > 0 ? (
              recentSymptoms.map((symptom) => (
                <div key={symptom.id} className="bg-white/5 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-white">{symptom.symptom}</h4>
                      <p className="text-sm text-white/70">Severity: {symptom.severity}/10</p>
                    </div>
                    <span className="text-xs text-white/50">
                      {new Date(symptom.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  {symptom.notes && (
                    <p className="text-sm text-white/70 mt-2">{symptom.notes}</p>
                  )}
                </div>
              ))
            ) : (
              <p className="text-white/70 text-center py-8">No symptoms logged yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard