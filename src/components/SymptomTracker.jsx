import React, { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import { Plus, Calendar, TrendingUp } from 'lucide-react'

const SymptomTracker = () => {
  const { symptoms, addSymptom } = useHealth()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    symptom: '',
    severity: 5,
    duration: '',
    notes: '',
    triggers: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.symptom.trim()) {
      addSymptom(formData)
      setFormData({
        symptom: '',
        severity: 5,
        duration: '',
        notes: '',
        triggers: ''
      })
      setShowForm(false)
    }
  }

  const getSeverityColor = (severity) => {
    if (severity <= 3) return 'bg-green-500'
    if (severity <= 6) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-white">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Symptom Tracker</h1>
          <p className="text-white/70">Log and monitor your symptoms over time</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          <Plus className="w-5 h-5" />
          Log Symptom
        </button>
      </div>

      {/* Add Symptom Form */}
      {showForm && (
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 animate-slide-up">
          <h3 className="text-lg font-semibold text-white mb-4">Log New Symptom</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Symptom *
                </label>
                <input
                  type="text"
                  value={formData.symptom}
                  onChange={(e) => setFormData({...formData, symptom: e.target.value})}
                  placeholder="e.g., Headache, Nausea, Fatigue"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Duration
                </label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  placeholder="e.g., 2 hours, All day"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Severity: {formData.severity}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={formData.severity}
                onChange={(e) => setFormData({...formData, severity: parseInt(e.target.value)})}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-white/60 mt-1">
                <span>Mild</span>
                <span>Moderate</span>
                <span>Severe</span>
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Possible Triggers
              </label>
              <input
                type="text"
                value={formData.triggers}
                onChange={(e) => setFormData({...formData, triggers: e.target.value})}
                placeholder="e.g., Stress, Food, Weather"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Additional Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="Any additional details..."
                rows={3}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Save Symptom
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Symptoms List */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">Recent Symptoms</h3>
        </div>
        <div className="p-6">
          {symptoms.length > 0 ? (
            <div className="space-y-4">
              {symptoms.map((symptom) => (
                <div key={symptom.id} className="bg-white/5 rounded-lg p-4 card-hover">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-white">{symptom.symptom}</h4>
                        <div className={`w-3 h-3 rounded-full ${getSeverityColor(symptom.severity)}`}></div>
                        <span className="text-sm text-white/70">Severity: {symptom.severity}/10</span>
                      </div>
                      
                      {symptom.duration && (
                        <p className="text-sm text-white/70 mb-1">Duration: {symptom.duration}</p>
                      )}
                      
                      {symptom.triggers && (
                        <p className="text-sm text-white/70 mb-1">Triggers: {symptom.triggers}</p>
                      )}
                      
                      {symptom.notes && (
                        <p className="text-sm text-white/70">{symptom.notes}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-white/50 text-sm">
                      <Calendar className="w-4 h-4" />
                      {new Date(symptom.timestamp).toLocaleDateString()}
                      <span className="hidden sm:inline">
                        {new Date(symptom.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-white/70">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No symptoms logged yet</p>
              <p className="text-sm">Start tracking to see patterns over time</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SymptomTracker