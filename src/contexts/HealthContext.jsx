import React, { createContext, useContext, useState, useEffect } from 'react'

const HealthContext = createContext()

export const useHealth = () => {
  const context = useContext(HealthContext)
  if (!context) {
    throw new Error('useHealth must be used within a HealthProvider')
  }
  return context
}

export const HealthProvider = ({ children }) => {
  const [symptoms, setSymptoms] = useState([])
  const [reminders, setReminders] = useState([])
  const [healthRecords, setHealthRecords] = useState([])
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com'
  })

  // Load data from localStorage on init
  useEffect(() => {
    const savedSymptoms = localStorage.getItem('healthsync-symptoms')
    const savedReminders = localStorage.getItem('healthsync-reminders')
    const savedRecords = localStorage.getItem('healthsync-records')

    if (savedSymptoms) setSymptoms(JSON.parse(savedSymptoms))
    if (savedReminders) setReminders(JSON.parse(savedReminders))
    if (savedRecords) setHealthRecords(JSON.parse(savedRecords))
  }, [])

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('healthsync-symptoms', JSON.stringify(symptoms))
  }, [symptoms])

  useEffect(() => {
    localStorage.setItem('healthsync-reminders', JSON.stringify(reminders))
  }, [reminders])

  useEffect(() => {
    localStorage.setItem('healthsync-records', JSON.stringify(healthRecords))
  }, [healthRecords])

  const addSymptom = (symptom) => {
    const newSymptom = {
      id: Date.now().toString(),
      ...symptom,
      timestamp: new Date().toISOString()
    }
    setSymptoms(prev => [newSymptom, ...prev])
  }

  const addReminder = (reminder) => {
    const newReminder = {
      id: Date.now().toString(),
      ...reminder,
      isEnabled: true,
      createdAt: new Date().toISOString()
    }
    setReminders(prev => [newReminder, ...prev])
  }

  const toggleReminder = (id) => {
    setReminders(prev => 
      prev.map(reminder => 
        reminder.id === id 
          ? { ...reminder, isEnabled: !reminder.isEnabled }
          : reminder
      )
    )
  }

  const deleteReminder = (id) => {
    setReminders(prev => prev.filter(reminder => reminder.id !== id))
  }

  const addHealthRecord = (record) => {
    const newRecord = {
      id: Date.now().toString(),
      ...record,
      uploadTimestamp: new Date().toISOString()
    }
    setHealthRecords(prev => [newRecord, ...prev])
  }

  const deleteHealthRecord = (id) => {
    setHealthRecords(prev => prev.filter(record => record.id !== id))
  }

  const value = {
    symptoms,
    reminders,
    healthRecords,
    user,
    addSymptom,
    addReminder,
    toggleReminder,
    deleteReminder,
    addHealthRecord,
    deleteHealthRecord
  }

  return (
    <HealthContext.Provider value={value}>
      {children}
    </HealthContext.Provider>
  )
}