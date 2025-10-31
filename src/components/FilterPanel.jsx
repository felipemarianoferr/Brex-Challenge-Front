import { useState } from 'react'
import { X, Calendar, ChevronDown, ChevronUp } from 'lucide-react'

function FilterPanel({
  filters,
  setFilters,
  clearFilters,
  hasActiveFilters,
  uniquePaymentMethods,
  uniqueDepartments,
  uniqueExpenseTypes,
  uniqueVendors,
  uniqueCurrencies,
  uniqueSrcAccounts,
  uniqueDstAccounts,
  uniqueRecurrencies
}) {
  const [expandedSections, setExpandedSections] = useState({
    dates: true,
    amount: true,
    payment: true,
    organization: true
  })

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  return (
    <div className="glass-effect rounded-xl p-4 shadow-lg mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600" />
          Filtros
        </h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 px-2 py-1 rounded hover:bg-blue-50"
          >
            <X className="w-4 h-4" />
            Limpar Tudo
          </button>
        )}
      </div>

      {/* Dates - Always visible, compact */}
      <div className="mb-3">
        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={() => toggleSection('dates')}
            className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600"
          >
            {expandedSections.dates ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
            Datas
          </button>
        </div>
        {expandedSections.dates && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Start Date</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => updateFilter('startDate', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">End Date</label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => updateFilter('endDate', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        )}
      </div>

      {/* Amount Range - Collapsible */}
      <div className="mb-3">
        <button
          onClick={() => toggleSection('amount')}
          className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600 mb-2"
        >
          {expandedSections.amount ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
          Valor
        </button>
        {expandedSections.amount && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Mínimo ($)</label>
              <input
                type="number"
                value={filters.minAmount}
                onChange={(e) => updateFilter('minAmount', e.target.value)}
                placeholder="0.00"
                step="0.01"
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Máximo ($)</label>
              <input
                type="number"
                value={filters.maxAmount}
                onChange={(e) => updateFilter('maxAmount', e.target.value)}
                placeholder="0.00"
                step="0.01"
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        )}
      </div>

      {/* Payment & Accounts - Collapsible */}
      <div className="mb-3">
        <button
          onClick={() => toggleSection('payment')}
          className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600 mb-2"
        >
          {expandedSections.payment ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
          Pagamento & Contas
        </button>
        {expandedSections.payment && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Método</label>
              <select
                value={filters.paymentMethod}
                onChange={(e) => updateFilter('paymentMethod', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todos</option>
                {uniquePaymentMethods.map(method => (
                  <option key={method} value={method}>{method}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Moeda</label>
              <select
                value={filters.currency}
                onChange={(e) => updateFilter('currency', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todas</option>
                {uniqueCurrencies.map(currency => (
                  <option key={currency} value={currency}>{currency}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Conta Origem</label>
              <select
                value={filters.srcAccount}
                onChange={(e) => updateFilter('srcAccount', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todas</option>
                {uniqueSrcAccounts.map(account => (
                  <option key={account} value={account}>{account}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Conta Destino</label>
              <select
                value={filters.dstAccount}
                onChange={(e) => updateFilter('dstAccount', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todas</option>
                {uniqueDstAccounts.map(account => (
                  <option key={account} value={account}>{account}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Organization - Collapsible */}
      <div>
        <button
          onClick={() => toggleSection('organization')}
          className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600 mb-2"
        >
          {expandedSections.organization ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
          Organização
        </button>
        {expandedSections.organization && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Departamento</label>
              <select
                value={filters.department}
                onChange={(e) => updateFilter('department', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todos</option>
                {uniqueDepartments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Tipo</label>
              <select
                value={filters.expenseType}
                onChange={(e) => updateFilter('expenseType', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todos</option>
                {uniqueExpenseTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Vendor</label>
              <select
                value={filters.vendor}
                onChange={(e) => updateFilter('vendor', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todos</option>
                {uniqueVendors.map(vendor => (
                  <option key={vendor} value={vendor}>{vendor}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Recorrência</label>
              <select
                value={filters.recurrency}
                onChange={(e) => updateFilter('recurrency', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todas</option>
                {uniqueRecurrencies.map(recurrency => (
                  <option key={recurrency} value={recurrency}>{recurrency}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default FilterPanel