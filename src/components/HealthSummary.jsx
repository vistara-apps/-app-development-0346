import React, { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import { Share2, Download, Calendar, Activity, Pill, FileText, Users } from 'lucide-react'

const HealthSummary = () => {
  const { symptoms, reminders, healthRecords, user } = useHealth()
  const [dateRange, setDateRange] = useState('30') // days
  const [includeSymptoms, setIncludeSymptoms] = useState(true)
  const [includeReminders, setIncludeReminders] = useState(true)
  const [includeRecords, setIncludeRecords] = useState(false)

  // Filter data based on date range
  const getFilteredData = () => {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - parseInt(dateRange))

    const filteredSymptoms = symptoms.filter(symptom => 
      new Date(symptom.timestamp) >= cutoffDate
    )

    return {
      symptoms: filteredSymptoms,
      reminders: reminders.filter(r => r.isEnabled),
      records: healthRecords
    }
  }

  const data = getFilteredData()

  const generateSummary = () => {
    const summary = {
      patient: user.name,
      email: user.email,
      dateRange: `Last ${dateRange} days`,
      generatedOn: new Date().toLocaleDateString(),
      ...(includeSymptoms && { symptoms: data.symptoms }),
      ...(includeReminders && { reminders: data.reminders }),
      ...(includeRecords && { records: data.records })
    }
    return summary
  }

  const handleShare = () => {
    const summary = generateSummary()
    const blob = new Blob([JSON.stringify(summary, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `health-summary-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const getSymptomStats = () => {
    if (data.symptoms.length === 0) return null

    const avgSeverity = data.symptoms.reduce((sum, s) => sum + s.severity, 0) / data.symptoms.length
    const mostCommon = data.symptoms.reduce((acc, symptom) => {
      acc[symptom.symptom] = (acc[symptom.symptom] || 0) + 1
      return acc
    }, {})
    
    const topSymptom = Object.entries(mostCommon).sort(([,a], [,b]) => b - a)[0]

    return {
      total: data.symptoms.length,
      avgSeverity: Math.round(avgSeverity * 10) / 10,
      mostCommon: topSymptom ? `${topSymptom[0]} (${topSymptom[1]} times)` : 'None'
    }
  }

  const symptomStats = getSymptomStats()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-white">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Health Summary</h1>
          <p className="text-white/70">Generate shareable health reports</p>
        </div>
        <button
          onClick={handleShare}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          <Download className="w-5 h-5" />
          Export Summary
        </button>
      </div>

      {/* Configuration */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
        <h3 className="text-lg font-semibold text-white mb-4">Summary Configuration</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Date Range
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 3 months</option>
              <option value="365">Last year</option>
            </select>
          </div>

          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Include in Summary
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-white">
                <input
                  type="checkbox"
                  checked={includeSymptoms}
                  onChange={(e) => setIncludeSymptoms(e.target.checked)}
                  className="w-4 h-4 text-blue-500 bg-white/10 border-white/30 rounded focus:ring-blue-500"
                />
                <span className="text-sm">Symptoms & Trends</span>
              </label>
              <label className="flex items-center gap-2 text-white">
                <input
                  type="checkbox"
                  checked={includeReminders}
                  onChange={(e) => setIncludeReminders(e.target.checked)}
                  className="w-4 h-4 text-blue-500 bg-white/10 border-white/30 rounded focus:ring-blue-500"
                />
                <span className="text-sm">Active Reminders</span>
              </label>
              <label className="flex items-center gap-2 text-white">
                <input
                  type="checkbox"
                  checked={includeRecords}
                  onChange={(e) => setIncludeRecords(e.target.checked)}
                  className="w-4 h-4 text-blue-500 bg-white/10 border-white/30 rounded focus:ring-blue-500"
                />
                <span className="text-sm">Health Records</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Preview */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">Summary Preview</h3>
          <p className="text-white/60 text-sm mt-1">
            Data for {dateRange} days • Generated {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Patient Info */}
          <div className="bg-white/5 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Patient Information
            </h4>
            <div className="text-white/70 text-sm space-y-1">
              <p>Name: {user.name}</p>
              <p>Email: {user.email}</p>
            </div>
          </div>

          {/* Symptoms Summary */}
          {includeSymptoms && (
            <div className="bg-white/5 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Symptoms ({dateRange} days)
              </h4>
              {symptomStats ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-white/60">Total Logs</p>
                    <p className="text-white font-medium">{symptomStats.total}</p>
                  </div>
                  <div>
                    <p className="text-white/60">Average Severity</p>
                    <p className="text-white font-medium">{symptomStats.avgSeverity}/10</p>
                  </div>
                  <div>
                    <p className="text-white/60">Most Common</p>
                    <p className="text-white font-medium">{symptomStats.mostCommon}</p>
                  </div>
                </div>
              ) : (
                <p className="text-white/60 text-sm">No symptoms logged in this period</p>
              )}
            </div>
          )}

          {/* Reminders Summary */}
          {includeReminders && (
            <div className="bg-white/5 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <Pill className="w-4 h-4" />
                Active Reminders
              </h4>
              {data.reminders.length > 0 ? (
                <div className="space-y-2">
                  {data.reminders.slice(0, 3).map((reminder) => (
                    <div key={reminder.id} className="flex justify-between items-center text-sm">
                      <span className="text-white">{reminder.title}</span>
                      <span className="text-white/60">{reminder.time} • {reminder.frequency}</span>
                    </div>
                  ))}
                  {data.reminders.length > 3 && (
                    <p className="text-white/60 text-xs">
                      +{data.reminders.length - 3} more reminders
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-white/60 text-sm">No active reminders</p>
              )}
            </div>
          )}

          {/* Records Summary */}
          {includeRecords && (
            <div className="bg-white/5 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Health Records
              </h4>
              {data.records.length > 0 ? (
                <div className="space-y-2">
                  {data.records.slice(0, 3).map((record) => (
                    <div key={record.id} className="flex justify-between items-center text-sm">
                      <span className="text-white">{record.fileName}</span>
                      <span className="text-white/60 capitalize">
                        {record.documentType.replace('-', ' ')}
                      </span>
                    </div>
                  ))}
                  {data.records.length > 3 && (
                    <p className="text-white/60 text-xs">
                      +{data.records.length - 3} more records
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-white/60 text-sm">No health records uploaded</p>
              )}
            </div>
          )}
        </div>

        {/* Share Actions */}
        <div className="p-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleShare}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Summary
            </button>
            <button
              className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share with Doctor
            </button>
          </div>
          <p className="text-white/60 text-xs text-center mt-2">
            Summary includes only selected data from the specified time period
          </p>
        </div>
      </div>
    </div>
  )
}

export default HealthSummary