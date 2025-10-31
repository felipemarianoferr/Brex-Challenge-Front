import { useState, useRef } from 'react'
import { Upload, FileText, Sparkles, TrendingUp, Shield, Zap, LogOut, Database } from 'lucide-react'
import { expensesAPI } from '../services/api'

function LandingPage({ onFileUpload, onLogout }) {
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const uploadCSV = async (file) => {
    setIsProcessing(true)
    setError('')
    
    try {
      // Upload CSV to backend (returns immediately, processing in background)
      await expensesAPI.uploadCSV(file)
      
      // Since processing happens in background, poll for data
      // Wait a bit for processing to start, then poll
      let attempts = 0
      const maxAttempts = 30 // 30 seconds max wait
      
      const checkForData = async () => {
        try {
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
            setIsProcessing(false)
            onFileUpload(parsedData, headers)
            return true
          }
          
          attempts++
          if (attempts < maxAttempts) {
            setTimeout(checkForData, 1000) // Check again in 1 second
          } else {
            setIsProcessing(false)
            setError('CSV uploaded successfully, but no expenses were found after processing. Please try refreshing.')
          }
        } catch (error) {
          attempts++
          if (attempts < maxAttempts) {
            setTimeout(checkForData, 1000)
          } else {
            setIsProcessing(false)
            setError('Error checking for processed data. The CSV may still be processing.')
          }
        }
      }
      
      // Start checking after a short delay to allow background processing to begin
      setTimeout(checkForData, 500)
      
    } catch (error) {
      console.error('Error uploading CSV:', error)
      setIsProcessing(false)
      setError(error.message || 'Error uploading CSV file. Please ensure it is a valid CSV file.')
    }
  }

  const handleReadDefaultCSV = async () => {
    setIsProcessing(true)
    setError('')
    
    try {
      // Read default CSV from backend (returns immediately, processing in background)
      await expensesAPI.readDefaultCSV()
      
      // Since processing happens in background, poll for data
      let attempts = 0
      const maxAttempts = 30 // 30 seconds max wait
      
      const checkForData = async () => {
        try {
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
            setIsProcessing(false)
            onFileUpload(parsedData, headers)
            return true
          }
          
          attempts++
          if (attempts < maxAttempts) {
            setTimeout(checkForData, 1000) // Check again in 1 second
          } else {
            setIsProcessing(false)
            setError('Default CSV loaded successfully, but no expenses were found after processing. Please try refreshing.')
          }
        } catch (error) {
          attempts++
          if (attempts < maxAttempts) {
            setTimeout(checkForData, 1000)
          } else {
            setIsProcessing(false)
            setError('Error checking for processed data. The CSV may still be processing.')
          }
        }
      }
      
      // Start checking after a short delay to allow background processing to begin
      setTimeout(checkForData, 500)
      
    } catch (error) {
      console.error('Error reading default CSV:', error)
      setIsProcessing(false)
      setError(error.message || 'Error reading default CSV file.')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file && file.type === 'text/csv') {
      uploadCSV(file)
    } else {
      setError('Please upload a valid CSV file.')
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      uploadCSV(file)
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Header with Logout */}
      <div className="text-center mb-12 w-full">
        <div className="flex items-center justify-between max-w-4xl mx-auto mb-4">
          <div className="flex-1"></div>
          <div className="flex items-center justify-center gap-2 flex-1">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold gradient-text">
              Spend Management
            </h1>
          </div>
          <div className="flex-1 flex justify-end">
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Transform your financial data into actionable insights. Upload your CSV and gain instant visibility into your spending.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl w-full">
        <FeatureCard
          icon={<Zap className="w-6 h-6" />}
          title="Instant Analysis"
          description="Upload and analyze your data in seconds"
        />
        <FeatureCard
          icon={<Shield className="w-6 h-6" />}
          title="Secure Processing"
          description="Your data is processed securely and privately"
        />
        <FeatureCard
          icon={<TrendingUp className="w-6 h-6" />}
          title="Smart Insights"
          description="Get powerful insights from your transaction data"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="w-full max-w-3xl mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Upload Area */}
      <div className="w-full max-w-3xl">
        <div
          className={`
            relative border-3 border-dashed rounded-2xl p-12
            transition-all duration-300 cursor-pointer
            ${isDragging 
              ? 'border-blue-500 bg-blue-50 scale-105 shadow-2xl' 
              : 'border-slate-300 bg-white/60 hover:border-blue-400 hover:bg-blue-50/50 shadow-xl'
            }
            ${isProcessing ? 'pointer-events-none opacity-75' : ''}
          `}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleButtonClick}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div className="flex flex-col items-center justify-center space-y-6">
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
                <p className="text-lg font-semibold text-slate-700">Processing your file...</p>
              </>
            ) : (
              <>
                <div className={`
                  p-6 rounded-full transition-all duration-300
                  ${isDragging ? 'bg-blue-500 scale-110' : 'bg-gradient-to-br from-blue-500 to-indigo-600'}
                  shadow-lg
                `}>
                  <Upload className={`w-12 h-12 ${isDragging ? 'text-white' : 'text-white'} transition-transform duration-300 ${isDragging ? 'translate-y-[-4px]' : ''}`} />
                </div>
                
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">
                    {isDragging ? 'Drop your CSV file here' : 'Drag & drop your CSV file'}
                  </h3>
                  <p className="text-slate-500 mb-4">
                    or click to browse
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
                    <FileText className="w-4 h-4" />
                    <span>CSV files only</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sparkle effects */}
          {!isProcessing && (
            <div className="absolute top-4 right-4 opacity-30">
              <Sparkles className="w-6 h-6 text-blue-400 animate-pulse" />
            </div>
          )}
        </div>
      </div>

      {/* Load Default CSV Button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={handleReadDefaultCSV}
          disabled={isProcessing}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          <Database className="w-5 h-5" />
          Load Default CSV
        </button>
      </div>

      {/* Footer text */}
      <p className="mt-8 text-sm text-slate-400 text-center">
        Start by uploading your transaction CSV file or load the default CSV to get started
      </p>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="glass-effect rounded-xl p-6 hover:shadow-lg transition-shadow">
      <div className="text-blue-600 mb-3">{icon}</div>
      <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  )
}

export default LandingPage
