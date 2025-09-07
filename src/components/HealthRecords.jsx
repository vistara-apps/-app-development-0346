import React, { useState } from 'react'
import { useHealth } from '../contexts/HealthContext'
import { Plus, FileText, Upload, Calendar, Trash2, Eye } from 'lucide-react'

const HealthRecords = () => {
  const { healthRecords, addHealthRecord, deleteHealthRecord } = useHealth()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    fileName: '',
    documentType: 'lab-result',
    notes: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.fileName.trim()) {
      addHealthRecord({
        fileName: formData.fileName,
        documentType: formData.documentType,
        notes: formData.notes,
        fileUrl: `#${formData.fileName}` // Placeholder URL
      })
      setFormData({
        fileName: '',
        documentType: 'lab-result',
        notes: ''
      })
      setShowForm(false)
    }
  }

  const getDocumentIcon = (type) => {
    switch (type) {
      case 'lab-result':
        return '🧪'
      case 'prescription':
        return '💊'
      case 'x-ray':
        return '🩻'
      case 'report':
        return '📋'
      case 'vaccination':
        return '💉'
      default:
        return '📄'
    }
  }

  const getDocumentColor = (type) => {
    switch (type) {
      case 'lab-result':
        return 'from-blue-500 to-blue-600'
      case 'prescription':
        return 'from-green-500 to-green-600'
      case 'x-ray':
        return 'from-purple-500 to-purple-600'
      case 'report':
        return 'from-orange-500 to-orange-600'
      case 'vaccination':
        return 'from-red-500 to-red-600'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-white">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Health Records</h1>
          <p className="text-white/70">Store and organize your medical documents</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Record
        </button>
      </div>

      {/* Add Record Form */}
      {showForm && (
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 animate-slide-up">
          <h3 className="text-lg font-semibold text-white mb-4">Add Health Record</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Document Name *
                </label>
                <input
                  type="text"
                  value={formData.fileName}
                  onChange={(e) => setFormData({...formData, fileName: e.target.value})}
                  placeholder="e.g., Blood Test Results, Chest X-Ray"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Document Type *
                </label>
                <select
                  value={formData.documentType}
                  onChange={(e) => setFormData({...formData, documentType: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="lab-result">Lab Result</option>
                  <option value="prescription">Prescription</option>
                  <option value="x-ray">X-Ray/Imaging</option>
                  <option value="report">Medical Report</option>
                  <option value="vaccination">Vaccination Record</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="Additional information about this document..."
                rows={3}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="border-2 border-dashed border-white/30 rounded-lg p-6 text-center">
              <Upload className="w-8 h-8 text-white/50 mx-auto mb-2" />
              <p className="text-white/70 mb-2">Upload your document</p>
              <p className="text-sm text-white/50">Supports PDF, JPG, PNG files</p>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-block mt-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg cursor-pointer transition-colors"
              >
                Choose File
              </label>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Save Record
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

      {/* Records Grid */}
      <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">Your Records</h3>
        </div>
        <div className="p-6">
          {healthRecords.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {healthRecords.map((record) => (
                <div key={record.id} className="bg-white/5 rounded-lg p-4 card-hover">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${getDocumentColor(record.documentType)} rounded-lg flex items-center justify-center text-2xl`}>
                      {getDocumentIcon(record.documentType)}
                    </div>
                    <div className="flex gap-1">
                      <button
                        className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded transition-colors"
                        title="View document"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteHealthRecord(record.id)}
                        className="p-1.5 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded transition-colors"
                        title="Delete record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <h4 className="font-semibold text-white mb-2 line-clamp-2">
                    {record.fileName}
                  </h4>
                  
                  <p className="text-sm text-white/70 mb-2 capitalize">
                    {record.documentType.replace('-', ' ')}
                  </p>
                  
                  {record.notes && (
                    <p className="text-sm text-white/60 mb-3 line-clamp-2">
                      {record.notes}
                    </p>
                  )}
                  
                  <div className="flex items-center gap-1 text-xs text-white/50">
                    <Calendar className="w-3 h-3" />
                    {new Date(record.uploadTimestamp).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-white/70">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No health records uploaded yet</p>
              <p className="text-sm">Add your first document to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default HealthRecords