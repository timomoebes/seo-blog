import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import pb from '../pocketbase'
import type { User } from '../../types'
import toast from 'react-hot-toast'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (data: RegisterData) => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  refreshAuth: () => Promise<void>
  isAdmin: boolean
  isEditor: boolean
  canEdit: boolean
}

interface RegisterData {
  name: string
  email: string
  password: string
  passwordConfirm: string
  role?: 'contributor' | 'editor' | 'admin'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        // Check if user is already authenticated
        if (pb.authStore.isValid) {
          await refreshAuth()
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
        pb.authStore.clear()
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()

    // Listen to auth store changes
    const unsubscribe = pb.authStore.onChange((token, model) => {
      if (model && token) {
        setUser(model as User)
      } else {
        setUser(null)
      }
    })

    return unsubscribe
  }, [])

  // Login function
  const login = useCallback(async (email: string, password: string) => {
    try {
      setIsLoading(true)
      const authData = await pb.collection('users').authWithPassword(email, password)
      
      if (!authData.record.active) {
        throw new Error('Account is deactivated. Please contact an administrator.')
      }

      setUser(authData.record as User)
      toast.success('Logged in successfully!')
    } catch (error: any) {
      console.error('Login error:', error)
      const message = error.data?.message || error.message || 'Login failed'
      toast.error(message)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Logout function
  const logout = useCallback(() => {
    pb.authStore.clear()
    setUser(null)
    toast.success('Logged out successfully!')
  }, [])

  // Register function
  const register = useCallback(async (data: RegisterData) => {
    try {
      setIsLoading(true)
      
      // Create user account
      const userData = {
        ...data,
        role: data.role || 'contributor',
        active: true, // New users are active by default
        verified: false, // Email verification required
      }

      const newUser = await pb.collection('users').create(userData)

      // Send verification email
      try {
        await pb.collection('users').requestVerification(data.email)
        toast.success('Account created! Please check your email to verify your account.')
      } catch (verificationError) {
        console.warn('Verification email failed:', verificationError)
        toast.success('Account created successfully!')
      }

      // Auto-login after registration
      await login(data.email, data.password)
    } catch (error: any) {
      console.error('Registration error:', error)
      const message = error.data?.message || error.message || 'Registration failed'
      toast.error(message)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [login])

  // Update profile function
  const updateProfile = useCallback(async (data: Partial<User>) => {
    if (!user) throw new Error('No user logged in')

    try {
      setIsLoading(true)
      const updatedUser = await pb.collection('users').update(user.id, data)
      setUser(updatedUser as User)
      toast.success('Profile updated successfully!')
    } catch (error: any) {
      console.error('Profile update error:', error)
      const message = error.data?.message || error.message || 'Profile update failed'
      toast.error(message)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [user])

  // Refresh auth function
  const refreshAuth = useCallback(async () => {
    try {
      if (pb.authStore.isValid) {
        const authData = await pb.collection('users').authRefresh()
        setUser(authData.record as User)
      }
    } catch (error) {
      console.error('Auth refresh error:', error)
      pb.authStore.clear()
      setUser(null)
      throw error
    }
  }, [])

  // Role checks
  const isAdmin = user?.role === 'admin'
  const isEditor = user?.role === 'editor' || user?.role === 'admin'
  const canEdit = user?.role === 'contributor' || user?.role === 'editor' || user?.role === 'admin'

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    register,
    updateProfile,
    refreshAuth,
    isAdmin,
    isEditor,
    canEdit,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Higher-order component for protecting routes
export interface WithAuthProps {
  requiredRole?: 'contributor' | 'editor' | 'admin'
  requireAuth?: boolean
}

export const withAuth = <P extends object>(
  Component: React.ComponentType<P>,
  options: WithAuthProps = {}
) => {
  return function AuthenticatedComponent(props: P) {
    const { user, isLoading } = useAuth()
    const { requiredRole, requireAuth = true } = options

    // Show loading state
    if (isLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="spinner w-8 h-8"></div>
        </div>
      )
    }

    // Check authentication requirement
    if (requireAuth && !user) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Authentication Required
            </h2>
            <p className="text-gray-600 mb-4">
              You need to be logged in to access this page.
            </p>
            <button
              onClick={() => window.location.href = '/login'}
              className="btn-primary"
            >
              Go to Login
            </button>
          </div>
        </div>
      )
    }

    // Check role requirement
    if (requiredRole && user) {
      const roleHierarchy = { contributor: 1, editor: 2, admin: 3 }
      const userLevel = roleHierarchy[user.role]
      const requiredLevel = roleHierarchy[requiredRole]

      if (userLevel < requiredLevel) {
        return (
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Access Denied
              </h2>
              <p className="text-gray-600 mb-4">
                You don't have permission to access this page.
              </p>
              <button
                onClick={() => window.history.back()}
                className="btn-secondary"
              >
                Go Back
              </button>
            </div>
          </div>
        )
      }
    }

    return <Component {...props} />
  }
}