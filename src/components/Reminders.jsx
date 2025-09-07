import React, { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import { Plus, Clock, Pill, Calendar, Bell, BellOff, Trash2 } from 'lucide-react'

const Reminders = () => {
  const { reminders, addReminder, toggleReminder, deleteReminder } = useHealth()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    type: 'medication',
    title: '',
    details: '',
    time: '',
    frequency: 'daily'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.title.trim() && formData.time) {
      addReminder(formData)
      setFormData({
        type: 'medication',
        title: '',
        details: '',
        time: '',
        frequency: 'daily'
      })
      setShowForm(false)
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'medication':
        return <Pill className="w-5 h-5" />
      case 'appointment':
        return <Calendar className="w-5 h-5" />
      default:
        return <Clock className="w-5 h-5" />
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'medication':
        return 'from-blue-500 to-blue-600'
      case 'appointment':
        return 'from-green-500 to-green-600'
      default:
        return 'from-purple-500 to-purple-600'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-white">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Reminders</h1>
          <p className="text-white/70">Never miss your medications or appointments</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Reminder
        </button>
      </div>

      {/* Add Reminder Form */}
      {showForm && (
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 animate-slide-up">
          <h3 className="text-lg font-semibold text-white mb-4">Create New Reminder</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Type *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="medication">Medication</option>
                  <option value="appointment">Appointment</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Frequency *
                </label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="as-needed">As Needed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="e.g., Take Vitamin D, Doctor's Appointment"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Time *
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Details
              </label>
              <textarea
                value={formData.details}
                onChange={(e) => setFormData({...formData, details: e.target.value})}
                placeholder="Dosage, location, or additional notes..."
                rows={3}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Create Reminder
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

      {/* Reminders List */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">Your Reminders</h3>
        </div>
        <div className="p-6">
          {reminders.length > 0 ? (
            <div className="space-y-4">
              {reminders.map((reminder) => (
                <div key={reminder.id} className="bg-white/5 rounded-lg p-4 card-hover">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`w-10 h-10 bg-gradient-to-br ${getTypeColor(reminder.type)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        {getTypeIcon(reminder.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-white mb-1">{reminder.title}</h4>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-white/70 mb-2">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {reminder.time}
                          </span>
                          <span className="capitalize">{reminder.frequency}</span>
                          <span className="capitalize bg-white/10 px-2 py-1 rounded">
                            {reminder.type}
                          </span>
                        </div>
                        {reminder.details && (
                          <p className="text-sm text-white/70">{reminder.details}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => toggleReminder(reminder.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          reminder.isEnabled
                            ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                            : 'bg-white/10 text-white/50 hover:bg-white/20'
                        }`}
                        title={reminder.isEnabled ? 'Disable reminder' : 'Enable reminder'}
                      >
                        {reminder.isEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                      </button>
                      
                      <button
                        onClick={() => deleteReminder(reminder.id)}
                        className="p-2 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-lg transition-colors"
                        title="Delete reminder"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-white/70">
              <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No reminders set up yet</p>
              <p className="text-sm">Add your first reminder to never miss important health tasks</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Reminders