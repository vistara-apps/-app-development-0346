import React from 'react'
import { 
  Activity, 
  Calendar, 
  FileText, 
  Share2, 
  Home,
  Heart
} from 'lucide-react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'symptoms', label: 'Symptoms', icon: Activity },
  { id: 'reminders', label: 'Reminders', icon: Calendar },
  { id: 'records', label: 'Records', icon: FileText },
  { id: 'summary', label: 'Summary', icon: Share2 }
]

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-full lg:w-64 bg-white/10 backdrop-blur-md border-r border-white/20">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">HealthSync</h1>
            <p className="text-sm text-white/70">Health Assistant</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-white/20 text-white shadow-lg' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar