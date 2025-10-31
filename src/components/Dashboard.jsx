import { useState, useMemo } from 'react'
import { Filter, X, TrendingUp, Calendar, CreditCard, Building2, BarChart3, LogOut } from 'lucide-react'
import FilterPanel from './FilterPanel'
import DataTable from './DataTable'
import Analytics from './Analytics'
import CashManagement from './CashManagement'

function Dashboard({ data, headers, onReset, onLogout }) {
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    paymentMethod: '',
    department: '',
    expenseType: '',
    vendor: '',
    currency: '',
    srcAccount: '',
    dstAccount: '',
    recurrency: '',
    minAmount: '',
    maxAmount: ''
  })
  const [showFilters, setShowFilters] = useState(true)
  const [showAnalytics, setShowAnalytics] = useState(true)

  // Extract unique values for filter dropdowns
  const uniquePaymentMethods = useMemo(() => {
    const methods = [...new Set(data.map(row => row.payment_method).filter(Boolean))]
    return methods.sort()
  }, [data])

  const uniqueDepartments = useMemo(() => {
    const depts = [...new Set(data.map(row => row.department).filter(Boolean))]
    return depts.sort()
  }, [data])

  const uniqueExpenseTypes = useMemo(() => {
    const types = [...new Set(data.map(row => row.expense_type).filter(Boolean))]
    return types.sort()
  }, [data])

  const uniqueVendors = useMemo(() => {
    const vendors = [...new Set(data.map(row => row.vendor_name).filter(Boolean))]
    return vendors.sort()
  }, [data])

  const uniqueCurrencies = useMemo(() => {
    const currencies = [...new Set(data.map(row => row.currency).filter(Boolean))]
    return currencies.sort()
  }, [data])

  const uniqueSrcAccounts = useMemo(() => {
    const accounts = [...new Set(data.map(row => row.src_account).filter(Boolean))]
    return accounts.sort()
  }, [data])

  const uniqueDstAccounts = useMemo(() => {
    const accounts = [...new Set(data.map(row => row.dst_account).filter(Boolean))]
    return accounts.sort()
  }, [data])

  const uniqueRecurrencies = useMemo(() => {
    const recurrencies = [...new Set(data.map(row => row.recurrency).filter(Boolean))]
    return recurrencies.sort()
  }, [data])

  // Filter data based on active filters
  const filteredData = useMemo(() => {
    return data.filter(row => {
      // Start date filter
      if (filters.startDate) {
        const rowStartDate = new Date(row.start_date || '')
        if (!isNaN(rowStartDate.getTime()) && rowStartDate < new Date(filters.startDate)) return false
      }

      // End date filter
      if (filters.endDate) {
        const rowEndDate = new Date(row.end_date || '')
        if (!isNaN(rowEndDate.getTime()) && rowEndDate > new Date(filters.endDate)) return false
      }

      // Payment method filter
      if (filters.paymentMethod && row.payment_method !== filters.paymentMethod) return false

      // Department filter
      if (filters.department && row.department !== filters.department) return false

      // Expense type filter
      if (filters.expenseType && row.expense_type !== filters.expenseType) return false

      // Vendor filter
      if (filters.vendor && row.vendor_name !== filters.vendor) return false

      // Currency filter
      if (filters.currency && row.currency !== filters.currency) return false

      // Source account filter
      if (filters.srcAccount && row.src_account !== filters.srcAccount) return false

      // Destination account filter
      if (filters.dstAccount && row.dst_account !== filters.dstAccount) return false

      // Recurrency filter
      if (filters.recurrency && row.recurrency !== filters.recurrency) return false

      // Amount filters
      const amount = parseFloat(row.amount) || 0
      if (filters.minAmount && amount < parseFloat(filters.minAmount)) return false
      if (filters.maxAmount && amount > parseFloat(filters.maxAmount)) return false

      return true
    })
  }, [data, filters])

  // Calculate summary statistics
  const totalAmount = useMemo(() => {
    return filteredData.reduce((sum, row) => sum + (parseFloat(row.amount) || 0), 0)
  }, [filteredData])

  const transactionCount = filteredData.length

  // Calculate date range from filtered data
  const dateRange = useMemo(() => {
    if (filteredData.length === 0) return null
    
    const dates = filteredData
      .map(row => {
        const dateStr = row.datetime || row.start_date || ''
        const date = new Date(dateStr)
        return isNaN(date.getTime()) ? null : date
      })
      .filter(Boolean)
    
    if (dates.length === 0) return null
    
    const minDate = new Date(Math.min(...dates))
    const maxDate = new Date(Math.max(...dates))
    
    return { minDate, maxDate }
  }, [filteredData])

  const clearFilters = () => {
    setFilters({
      startDate: '',
      endDate: '',
      paymentMethod: '',
      department: '',
      expenseType: '',
      vendor: '',
      currency: '',
      srcAccount: '',
      dstAccount: '',
      recurrency: '',
      minAmount: '',
      maxAmount: ''
    })
  }

  const hasActiveFilters = Object.values(filters).some(value => value !== '')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <header className="glass-effect border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Spend Management Dashboard</h1>
                <p className="text-sm text-slate-500">Analyze and filter your transaction data</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAnalytics(!showAnalytics)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                {showAnalytics ? 'Hide Analytics' : 'Show Analytics'}
              </button>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
              <button
                onClick={onReset}
                className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                New Upload
              </button>
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <SummaryCard
            icon={<TrendingUp className="w-5 h-5" />}
            title="Total Amount"
            value={`$${totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            color="blue"
          />
          <SummaryCard
            icon={<CreditCard className="w-5 h-5" />}
            title="Transactions"
            value={transactionCount.toLocaleString()}
            color="indigo"
          />
          <SummaryCard
            icon={<Building2 className="w-5 h-5" />}
            title="Avg. Transaction"
            value={`$${transactionCount > 0 ? (totalAmount / transactionCount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}`}
            color="purple"
          />
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            clearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
            uniquePaymentMethods={uniquePaymentMethods}
            uniqueDepartments={uniqueDepartments}
            uniqueExpenseTypes={uniqueExpenseTypes}
            uniqueVendors={uniqueVendors}
            uniqueCurrencies={uniqueCurrencies}
            uniqueSrcAccounts={uniqueSrcAccounts}
            uniqueDstAccounts={uniqueDstAccounts}
            uniqueRecurrencies={uniqueRecurrencies}
          />
        )}

        {/* Cash Management Section */}
        <div className="mb-6">
          <CashManagement data={filteredData} />
        </div>

        {/* Analytics Section */}
        {showAnalytics && (
          <div className="mb-6">
            <Analytics data={filteredData} />
          </div>
        )}

        {/* Date Range Display */}
        {dateRange && (
          <div className="mt-6 mb-4 glass-effect rounded-lg px-6 py-4 shadow-md">
            <div className="flex items-center gap-2 text-slate-700">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium">
                Displaying transactions from{' '}
                <span className="font-semibold text-blue-700">
                  {dateRange.minDate.toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
                {' '}to{' '}
                <span className="font-semibold text-blue-700">
                  {dateRange.maxDate.toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </span>
            </div>
          </div>
        )}

        {/* Data Table */}
        <div className={dateRange ? '' : 'mt-6'}>
          <DataTable data={filteredData} headers={headers} />
        </div>
      </div>
    </div>
  )
}

function SummaryCard({ icon, title, value, color }) {
  const colorClasses = {
    blue: 'bg-blue-500 text-white',
    indigo: 'bg-indigo-500 text-white',
    purple: 'bg-purple-500 text-white'
  }

  return (
    <div className="glass-effect rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-slate-800">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
