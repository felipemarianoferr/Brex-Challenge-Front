import { useState, useMemo } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { TrendingUp, DollarSign, Users, Building2, BarChart3 } from 'lucide-react'

const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

function Analytics({ data }) {
  const [activeTab, setActiveTab] = useState('overview')

  // Spending trend over time (monthly)
  const monthlySpending = useMemo(() => {
    const monthly = {}
    data.forEach(row => {
      const date = new Date(row.datetime || row.start_date || '')
      if (!isNaN(date.getTime())) {
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        const monthName = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        if (!monthly[monthKey]) {
          monthly[monthKey] = { month: monthName, amount: 0, count: 0 }
        }
        monthly[monthKey].amount += parseFloat(row.amount) || 0
        monthly[monthKey].count += 1
      }
    })
    return Object.values(monthly).sort((a, b) => a.month.localeCompare(b.month))
  }, [data])

  // Spending by department
  const spendingByDepartment = useMemo(() => {
    const deptMap = {}
    data.forEach(row => {
      const dept = row.department || 'Unknown'
      if (!deptMap[dept]) {
        deptMap[dept] = { name: dept, amount: 0, count: 0 }
      }
      deptMap[dept].amount += parseFloat(row.amount) || 0
      deptMap[dept].count += 1
    })
    return Object.values(deptMap)
      .sort((a, b) => b.amount - a.amount)
      .map(item => ({
        ...item,
        amount: Math.round(item.amount * 100) / 100
      }))
  }, [data])

  // Spending by expense type
  const spendingByExpenseType = useMemo(() => {
    const typeMap = {}
    data.forEach(row => {
      const type = row.expense_type || 'Unknown'
      if (!typeMap[type]) {
        typeMap[type] = { name: type, amount: 0, count: 0 }
      }
      typeMap[type].amount += parseFloat(row.amount) || 0
      typeMap[type].count += 1
    })
    return Object.values(typeMap)
      .sort((a, b) => b.amount - a.amount)
      .map(item => ({
        ...item,
        amount: Math.round(item.amount * 100) / 100
      }))
  }, [data])

  // Top vendors
  const topVendors = useMemo(() => {
    const vendorMap = {}
    data.forEach(row => {
      const vendor = row.vendor_name || 'Unknown'
      if (!vendorMap[vendor]) {
        vendorMap[vendor] = { name: vendor, amount: 0, count: 0 }
      }
      vendorMap[vendor].amount += parseFloat(row.amount) || 0
      vendorMap[vendor].count += 1
    })
    return Object.values(vendorMap)
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 10)
      .map(item => ({
        ...item,
        amount: Math.round(item.amount * 100) / 100
      }))
  }, [data])

  // Payment method distribution
  const paymentMethodDistribution = useMemo(() => {
    const methodMap = {}
    data.forEach(row => {
      const method = row.payment_method || 'Unknown'
      if (!methodMap[method]) {
        methodMap[method] = { name: method, value: 0, count: 0 }
      }
      methodMap[method].value += parseFloat(row.amount) || 0
      methodMap[method].count += 1
    })
    return Object.values(methodMap).map((item, index) => ({
      ...item,
      value: Math.round(item.value * 100) / 100
    }))
  }, [data])

  // Recurrency distribution
  const recurrencyDistribution = useMemo(() => {
    const recurrencyMap = {}
    data.forEach(row => {
      const recurrency = row.recurrency || 'Unknown'
      if (!recurrencyMap[recurrency]) {
        recurrencyMap[recurrency] = { name: recurrency, value: 0, count: 0 }
      }
      recurrencyMap[recurrency].value += parseFloat(row.amount) || 0
      recurrencyMap[recurrency].count += 1
    })
    return Object.values(recurrencyMap).map((item, index) => ({
      ...item,
      value: Math.round(item.value * 100) / 100
    }))
  }, [data])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
          <p className="font-semibold text-slate-800 mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'departments', label: 'Departments', icon: Building2 },
    { id: 'vendors', label: 'Vendors & Payment', icon: DollarSign }
  ]

  return (
    <div className="glass-effect rounded-xl shadow-lg overflow-hidden">
      {/* Tab Navigation */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
        <div className="flex space-x-1 px-4 pt-4">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg transition-all
                  ${
                    activeTab === tab.id
                      ? 'bg-white text-blue-600 shadow-sm border-t border-l border-r border-slate-200'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-white/50'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Monthly Spending Trend */}
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Spending Trend Over Time
              </h3>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={monthlySpending}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#6b7280"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    tick={{ fontSize: 12 }}
                    tickFormatter={formatCurrency}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Spending"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Two Column Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Payment Method Distribution */}
              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                  Payment Methods
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={paymentMethodDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {paymentMethodDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Recurrency Distribution */}
              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-orange-600" />
                  Recurrency Pattern
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={recurrencyDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {recurrencyDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Departments Tab */}
        {activeTab === 'departments' && (
          <div className="space-y-6">
            {/* Spending by Department */}
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-600" />
                Spending by Department
              </h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={spendingByDepartment}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#6b7280"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    tick={{ fontSize: 11 }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    tick={{ fontSize: 12 }}
                    tickFormatter={formatCurrency}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" fill="#6366f1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Spending by Expense Type */}
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                Spending by Expense Type
              </h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={spendingByExpenseType} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    type="number"
                    stroke="#6b7280"
                    tick={{ fontSize: 12 }}
                    tickFormatter={formatCurrency}
                  />
                  <YAxis 
                    type="category"
                    dataKey="name"
                    stroke="#6b7280"
                    tick={{ fontSize: 11 }}
                    width={120}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" fill="#10b981" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Vendors & Payment Tab */}
        {activeTab === 'vendors' && (
          <div className="space-y-6">
            {/* Top Vendors */}
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-rose-600" />
                Top 10 Vendors by Spending
              </h3>
              <ResponsiveContainer width="100%" height={450}>
                <BarChart data={topVendors} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    type="number"
                    stroke="#6b7280"
                    tick={{ fontSize: 12 }}
                    tickFormatter={formatCurrency}
                  />
                  <YAxis 
                    type="category"
                    dataKey="name"
                    stroke="#6b7280"
                    tick={{ fontSize: 11 }}
                    width={180}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" fill="#ec4899" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Analytics