import { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Login from './components/Login'
import Register from './components/Register'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'

function AppContent() {
  const [showRegister, setShowRegister] = useState(false)
  const [data, setData] = useState(null)
  const [headers, setHeaders] = useState([])
  const { isAuthenticated, isLoading, hasData, logout, refreshDataStatus } = useAuth()

  // Load user data if authenticated and has data
  useEffect(() => {
    if (isAuthenticated && hasData && !data) {
      loadUserData()
    }
  }, [isAuthenticated, hasData])

  const loadUserData = async () => {
    try {
      const { expensesAPI } = await import('./services/api')
      const expenses = await expensesAPI.listExpenses(0, 1000)
      
      if (expenses && expenses.length > 0) {
        // Convert expenses to format expected by Dashboard
        const headers = Object.keys(expenses[0]).filter(key => 
          key !== 'id' && key !== 'user_id' && key !== 'created_at'
        )
        const parsedData = expenses.map(expense => {
          const row = {}
          headers.forEach(header => {
            row[header] = expense[header] || ''
          })
          return row
        })
        setData(parsedData)
        setHeaders(headers)
      }
    } catch (error) {
      console.error('Error loading user data:', error)
    }
  }

  const handleFileUpload = (parsedData, fileHeaders) => {
    setData(parsedData)
    setHeaders(fileHeaders)
    // Refresh data status after upload
    refreshDataStatus()
  }

  const handleReset = () => {
    setData(null)
    setHeaders([])
  }

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    )
  }

  // Show login/register if not authenticated
  if (!isAuthenticated) {
    return showRegister ? (
      <Register onSwitchToLogin={() => setShowRegister(false)} />
    ) : (
      <Login onSwitchToRegister={() => setShowRegister(true)} />
    )
  }

  // If authenticated but no data, show upload page
  if (!hasData) {
    return <LandingPage onFileUpload={handleFileUpload} onLogout={logout} />
  }

  // If authenticated with data, show dashboard (or landing page if data not loaded yet)
  return (
    <div className="min-h-screen">
      {!data ? (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      ) : (
        <Dashboard data={data} headers={headers} onReset={handleReset} onLogout={logout} />
      )}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
