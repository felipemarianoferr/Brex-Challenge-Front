import { useState, useRef } from 'react'
import { Upload, FileText, Sparkles, TrendingUp, Shield, Zap } from 'lucide-react'
import Papa from 'papaparse'

function LandingPage({ onFileUpload }) {
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const parseCSV = (file) => {
    setIsProcessing(true)
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || []
        const parsedData = results.data.filter(row => 
          Object.values(row).some(value => value && value.trim() !== '')
        )
        setIsProcessing(false)
        onFileUpload(parsedData, headers)
      },
      error: (error) => {
        console.error('Error parsing CSV:', error)
        setIsProcessing(false)
        alert('Error parsing CSV file. Please ensure it is a valid CSV file.')
      }
    })
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file && file.type === 'text/csv') {
      parseCSV(file)
    } else {
      alert('Please upload a valid CSV file.')
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      parseCSV(file)
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl font-bold gradient-text">
            Spend Management
          </h1>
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

      {/* Footer text */}
      <p className="mt-8 text-sm text-slate-400 text-center">
        Start by uploading your transaction CSV file to get started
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
