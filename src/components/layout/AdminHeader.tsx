import React from 'react'
import { Link } from 'react-router-dom'
import { Bell, User, LogOut, Home } from 'lucide-react'
import { useAuth } from '../../lib/auth/AuthProvider'

export const AdminHeader: React.FC = () => {
  const { user, logout } = useAuth()

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-primary-600 hover:text-primary-700 transition-colors">
            <Home className="w-5 h-5" />
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">Admin Dashboard</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-700">{user?.name}</span>
            </div>
            
            <button
              onClick={logout}
              className="text-red-600 hover:text-red-700 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}