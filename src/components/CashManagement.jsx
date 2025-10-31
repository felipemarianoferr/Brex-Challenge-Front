import { useState, useMemo } from 'react'
import { DollarSign, TrendingDown, Calendar, Edit2, Save } from 'lucide-react'

function CashManagement({ data }) {
  const [cashAmount, setCashAmount] = useState(500000)
  const [isEditing, setIsEditing] = useState(false)
  const [tempCash, setTempCash] = useState(cashAmount)

  // Calculate monthly burn rate
  const burnRate = useMemo(() => {
    const monthly = {}
    data.forEach(row => {
      const date = new Date(row.datetime || row.start_date || '')
      if (!isNaN(date.getTime())) {
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        if (!monthly[monthKey]) {
          monthly[monthKey] = 0
        }
        monthly[monthKey] += parseFloat(row.amount) || 0
      }
    })
    
    const monthlyAmounts = Object.values(monthly)
    if (monthlyAmounts.length === 0) return 0
    
    // Average monthly burn rate
    const total = monthlyAmounts.reduce((sum, val) => sum + val, 0)
    return total / monthlyAmounts.length
  }, [data])

  // Calculate runway in months
  const runway = useMemo(() => {
    if (burnRate <= 0) return Infinity
    return cashAmount / burnRate
  }, [cashAmount, burnRate])

  // Calculate daily burn rate
  const dailyBurnRate = useMemo(() => {
    return burnRate / 30 // Approximate days per month
  }, [burnRate])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const formatMonths = (months) => {
    if (!isFinite(months) || months === Infinity) return 'N/A'
    if (months < 1) {
      const days = Math.floor(months * 30)
      return `${days} days`
    }
    const wholeMonths = Math.floor(months)
    const remainingDays = Math.floor((months - wholeMonths) * 30)
    if (wholeMonths === 0) {
      return `${remainingDays} days`
    }
    return remainingDays > 0 
      ? `${wholeMonths} month${wholeMonths > 1 ? 's' : ''} ${remainingDays} day${remainingDays > 1 ? 's' : ''}`
      : `${wholeMonths} month${wholeMonths > 1 ? 's' : ''}`
  }

  const handleEdit = () => {
    setIsEditing(true)
    setTempCash(cashAmount)
  }

  const handleSave = () => {
    if (tempCash >= 0) {
      setCashAmount(tempCash)
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setTempCash(cashAmount)
    setIsEditing(false)
  }

  const getRunwayStatus = () => {
    if (!isFinite(runway) || runway === Infinity) return 'neutral'
    if (runway < 3) return 'critical'
    if (runway < 6) return 'warning'
    return 'healthy'
  }

  const statusColors = {
    critical: 'text-red-600 bg-red-50 border-red-200',
    warning: 'text-orange-600 bg-orange-50 border-orange-200',
    healthy: 'text-green-600 bg-green-50 border-green-200',
    neutral: 'text-slate-600 bg-slate-50 border-slate-200'
  }

  return (
    <div className="glass-effect rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-blue-600" />
          Cash Management & Runway
        </h2>
      </div>

      {/* Cash Input Section */}
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-700">Total Cash Available</label>
          {!isEditing && (
            <button
              onClick={handleEdit}
              className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>
          )}
        </div>
        {isEditing ? (
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <input
                type="number"
                value={tempCash}
                onChange={(e) => setTempCash(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-semibold"
                placeholder="Enter cash amount"
                min="0"
                step="1000"
                autoFocus
              />
            </div>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="text-3xl font-bold text-blue-700">
            {formatCurrency(cashAmount)}
          </div>
        )}
        <p className="text-xs text-slate-500 mt-2">
          Adjust this amount to simulate different cash scenarios
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Monthly Burn Rate */}
        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-red-500" />
            <h3 className="text-sm font-medium text-slate-600">Monthly Burn Rate</h3>
          </div>
          <p className="text-2xl font-bold text-slate-800">
            {formatCurrency(burnRate)}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Avg. monthly spending
          </p>
        </div>

        {/* Daily Burn Rate */}
        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5 text-orange-500" />
            <h3 className="text-sm font-medium text-slate-600">Daily Burn Rate</h3>
          </div>
          <p className="text-2xl font-bold text-slate-800">
            {formatCurrency(dailyBurnRate)}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Approx. daily spending
          </p>
        </div>

        {/* Runway */}
        <div className={`bg-white rounded-lg p-4 border-2 ${statusColors[getRunwayStatus()]}`}>
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5" />
            <h3 className="text-sm font-medium">Runway</h3>
          </div>
          <p className="text-2xl font-bold">
            {formatMonths(runway)}
          </p>
          <p className="text-xs mt-1 opacity-75">
            Time until cash runs out
          </p>
        </div>
      </div>

      {/* Runway Status Indicator */}
      {isFinite(runway) && runway !== Infinity && (
        <div className="mt-6 p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">Runway Status</span>
            <span className={`text-xs font-semibold px-2 py-1 rounded ${
              runway < 3 
                ? 'bg-red-100 text-red-700' 
                : runway < 6 
                ? 'bg-orange-100 text-orange-700'
                : 'bg-green-100 text-green-700'
            }`}>
              {runway < 3 ? 'Critical' : runway < 6 ? 'Warning' : 'Healthy'}
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${
                runway < 3 
                  ? 'bg-red-500' 
                  : runway < 6 
                  ? 'bg-orange-500'
                  : 'bg-green-500'
              }`}
              style={{ 
                width: `${Math.min(100, (runway / 24) * 100)}%` // Scale to 24 months max
              }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Based on current spending patterns and available cash
          </p>
        </div>
      )}

      {/* Quick Scenario Buttons */}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <p className="text-sm font-medium text-slate-700 mb-3">Quick Scenarios</p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: '$100K', value: 100000 },
            { label: '$250K', value: 250000 },
            { label: '$500K', value: 500000 },
            { label: '$1M', value: 1000000 },
            { label: '$2M', value: 2000000 }
          ].map(scenario => (
            <button
              key={scenario.value}
              onClick={() => {
                setCashAmount(scenario.value)
                setIsEditing(false)
              }}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                cashAmount === scenario.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {scenario.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CashManagement
