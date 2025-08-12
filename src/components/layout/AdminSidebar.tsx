import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText, 
  FolderOpen, 
  Tag, 
  MessageCircle, 
  Users, 
  Settings 
} from 'lucide-react'
import { useAuth } from '../../lib/auth/AuthProvider'

export const AdminSidebar: React.FC = () => {
  const location = useLocation()
  const { isAdmin, isEditor } = useAuth()

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, current: location.pathname === '/admin' },
    { name: 'Posts', href: '/admin/posts', icon: FileText, current: location.pathname.startsWith('/admin/posts') },
    { name: 'Categories', href: '/admin/categories', icon: FolderOpen, current: location.pathname === '/admin/categories', requiresEditor: true },
    { name: 'Tags', href: '/admin/tags', icon: Tag, current: location.pathname === '/admin/tags', requiresEditor: true },
    { name: 'Comments', href: '/admin/comments', icon: MessageCircle, current: location.pathname === '/admin/comments', requiresEditor: true },
    { name: 'Users', href: '/admin/users', icon: Users, current: location.pathname === '/admin/users', requiresAdmin: true },
    { name: 'Settings', href: '/admin/settings', icon: Settings, current: location.pathname === '/admin/settings', requiresAdmin: true },
  ]

  const filteredNavigation = navigation.filter(item => {
    if (item.requiresAdmin && !isAdmin) return false
    if (item.requiresEditor && !isEditor) return false
    return true
  })

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="p-4">
        <ul className="space-y-2">
          {filteredNavigation.map((item) => (
            <li key={item.name}>
              <Link
                to={item.href}
                className={`
                  flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                  ${item.current
                    ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }
                `}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}