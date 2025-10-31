const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

/**
 * Get authentication token from localStorage
 */
export const getToken = () => {
  return localStorage.getItem('token')
}

/**
 * Set authentication token in localStorage
 */
export const setToken = (token) => {
  localStorage.setItem('token', token)
}

/**
 * Remove authentication token from localStorage
 */
export const removeToken = () => {
  localStorage.removeItem('token')
}

/**
 * Make an authenticated API request
 */
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }))
    throw new Error(error.detail || `API error: ${response.status}`)
  }

  return response.json()
}

/**
 * Make a file upload request
 */
const apiUpload = async (endpoint, file, options = {}) => {
  const token = getToken()
  const formData = new FormData()
  formData.append('file', file)

  const headers = {}
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: formData,
    ...options,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }))
    throw new Error(error.detail || `API error: ${response.status}`)
  }

  return response.json()
}

// Auth API endpoints
export const authAPI = {
  register: async (email, password, fullName) => {
    return apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
        full_name: fullName,
      }),
    })
  },

  login: async (email, password) => {
    const formData = new URLSearchParams()
    formData.append('username', email)
    formData.append('password', password)

    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: response.statusText }))
      throw new Error(error.detail || `Login failed: ${response.status}`)
    }

    const data = await response.json()
    setToken(data.access_token)
    return data  // Returns { access_token, token_type, has_data }
  },
}

// Expenses API endpoints
export const expensesAPI = {
  uploadCSV: async (file) => {
    return apiUpload('/api/expenses/upload-csv', file)
  },

  readDefaultCSV: async () => {
    return apiRequest('/api/expenses/read-default-csv', {
      method: 'POST',
    })
  },

  listExpenses: async (skip = 0, limit = 100) => {
    return apiRequest(`/api/expenses?skip=${skip}&limit=${limit}`)
  },

  getExpense: async (transactionId) => {
    return apiRequest(`/api/expenses/${transactionId}`)
  },

  queryExpenses: async (filters = {}) => {
    const params = new URLSearchParams()
    
    if (filters.skip !== undefined) params.append('skip', filters.skip)
    if (filters.limit !== undefined) params.append('limit', filters.limit)
    if (filters.department) params.append('department', filters.department)
    if (filters.expense_type) params.append('expense_type', filters.expense_type)
    if (filters.vendor_name) params.append('vendor_name', filters.vendor_name)
    if (filters.currency) params.append('currency', filters.currency)
    if (filters.min_amount !== undefined) params.append('min_amount', filters.min_amount)
    if (filters.max_amount !== undefined) params.append('max_amount', filters.max_amount)
    if (filters.start_date) params.append('start_date', filters.start_date)
    if (filters.end_date) params.append('end_date', filters.end_date)

    return apiRequest(`/api/expenses/query/database?${params.toString()}`)
  },
}

