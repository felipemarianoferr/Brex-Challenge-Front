import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI, getToken, removeToken } from '../services/api'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [hasData, setHasData] = useState(false)

  // Check if user is already logged in on mount
  useEffect(() => {
    const token = getToken()
    if (token) {
      setIsAuthenticated(true)
      // Check if user has data by fetching expenses count
      checkUserData()
    } else {
      setIsLoading(false)
    }
  }, [])

  const checkUserData = async () => {
    try {
      const { expensesAPI } = await import('../services/api')
      const expenses = await expensesAPI.listExpenses(0, 1)
      setHasData(expenses && expenses.length > 0)
    } catch (error) {
      setHasData(false)
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const response = await authAPI.login(email, password)
      setIsAuthenticated(true)
      setUser({ email }) // Store minimal user info
      setHasData(response.has_data || false)
      return { success: true, hasData: response.has_data || false }
    } catch (error) {
      return { 
        success: false, 
        error: error.message || 'Login failed. Please check your credentials.' 
      }
    }
  }

  const register = async (email, password, fullName) => {
    try {
      await authAPI.register(email, password, fullName)
      // After registration, automatically log in
      return await login(email, password)
    } catch (error) {
      return { 
        success: false, 
        error: error.message || 'Registration failed. Please try again.' 
      }
    }
  }

  const logout = () => {
    removeToken()
    setUser(null)
    setIsAuthenticated(false)
    setHasData(false)
  }

  const value = {
    user,
    isAuthenticated,
    isLoading,
    hasData,
    login,
    register,
    logout,
    refreshDataStatus: checkUserData,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

