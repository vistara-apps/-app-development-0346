import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useHealth } from '../contexts/HealthContext'
import { format, subDays, startOfDay } from 'date-fns'

const SymptomChart = () => {
  const { symptoms } = useHealth()

  // Generate chart data for the last 7 days
  const chartData = React.useMemo(() => {
    const data = []
    
    for (let i = 6; i >= 0; i--) {
      const date = startOfDay(subDays(new Date(), i))
      const dateStr = format(date, 'MMM dd')
      
      const daySymptoms = symptoms.filter(symptom => {
        const symptomDate = startOfDay(new Date(symptom.timestamp))
        return symptomDate.getTime() === date.getTime()
      })
      
      const avgSeverity = daySymptoms.length > 0 
        ? daySymptoms.reduce((sum, s) => sum + s.severity, 0) / daySymptoms.length
        : 0
      
      data.push({
        date: dateStr,
        severity: Math.round(avgSeverity * 10) / 10,
        count: daySymptoms.length
      })
    }
    
    return data
  }, [symptoms])

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border">
          <p className="font-medium">{label}</p>
          <p className="text-blue-600">
            Avg Severity: {payload[0].value}
          </p>
          <p className="text-gray-600">
            Logs: {payload[0].payload.count}
          </p>
        </div>
      )
    }
    return null
  }

  if (symptoms.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-white/70">
        <p>No symptom data to display</p>
      </div>
    )
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="date" 
            stroke="rgba(255,255,255,0.7)"
            fontSize={12}
          />
          <YAxis 
            stroke="rgba(255,255,255,0.7)"
            fontSize={12}
            domain={[0, 10]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="severity" 
            stroke="#3B82F6" 
            strokeWidth={3}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SymptomChart