import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const fetchTransactions = createAsyncThunk(
  'transactions/fetchTransactions',
  async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.type) params.append('type', filters.type)
    if (filters.category) params.append('category', filters.category)
    if (filters.startDate) params.append('startDate', filters.startDate)
    if (filters.endDate) params.append('endDate', filters.endDate)
    
    const response = await axios.get(`${API_URL}/transactions?${params.toString()}`)
    return response?.data?.data
  }
)

export const fetchSummary = createAsyncThunk(
  'transactions/fetchSummary',
  async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.startDate) params.append('startDate', filters.startDate)
    if (filters.endDate) params.append('endDate', filters.endDate)
    
    const response = await axios.get(`${API_URL}/transactions/summary?${params.toString()}`)
    return response?.data?.data
  }
)

export const addTransaction = createAsyncThunk(
  'transactions/addTransaction',
  async (transactionData) => {
    const response = await axios.post(`${API_URL}/transactions`, transactionData)
    return response?.data?.data
  }
)

export const updateTransaction = createAsyncThunk(
  'transactions/updateTransaction',
  async ({ id, transactionData }) => {
    const response = await axios.put(`${API_URL}/transactions/${id}`, transactionData)
    return response?.data?.data
  }
)

export const deleteTransaction = createAsyncThunk(
  'transactions/deleteTransaction',
  async (id) => {
    await axios.delete(`${API_URL}/transactions/${id}`)
    return id
  }
)

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: {
    items: [],
    summary: {
      totalIncome: 0,
      totalExpense: 0,
      balance: 0,
      categoryBreakdown: {},
    },
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(fetchSummary.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.loading = false
        state.summary = action.payload
      })
      .addCase(fetchSummary.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(addTransaction.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })
      .addCase(addTransaction.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item._id === action.payload._id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item._id !== action.payload)
      })
  },
})

export const { clearError } = transactionsSlice.actions
export default transactionsSlice.reducer

