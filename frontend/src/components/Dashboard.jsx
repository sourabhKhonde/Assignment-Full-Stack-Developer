import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTransactions, fetchSummary, addTransaction, deleteTransaction } from '../store/slices/transactionsSlice'
import TransactionForm from './TransactionForm'
import TransactionList from './TransactionList'
import SummaryCards from './SummaryCards'
import Charts from './Charts'
import Filters from './Filters'
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card'
import { Loader2, Plus } from 'lucide-react'
import { Button } from './ui/Button'

function Dashboard() {
  const dispatch = useDispatch()
  const { items, summary, loading, error } = useSelector((state) => state.transactions)
  const [showForm, setShowForm] = useState(false)
  const [filters, setFilters] = useState({})

  useEffect(() => {
    dispatch(fetchTransactions(filters))
    dispatch(fetchSummary(filters))
  }, [dispatch, filters])

  const handleAddTransaction = async (transactionData) => {
    await dispatch(addTransaction(transactionData))
    dispatch(fetchTransactions(filters))
    dispatch(fetchSummary(filters))
    setShowForm(false)
  }

  const handleDeleteTransaction = async (id) => {
    await dispatch(deleteTransaction(id))
    dispatch(fetchTransactions(filters))
    dispatch(fetchSummary(filters))
  }

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Expense Tracker</h1>
        <p className="text-gray-600">Manage your income and expenses efficiently</p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-800">
          Error: {error}
        </div>
      )}

      <div className="mb-6">
        <Button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          {showForm ? 'Cancel' : 'Add Transaction'}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Add New Transaction</CardTitle>
          </CardHeader>
          <CardContent>
            <TransactionForm onSubmit={handleAddTransaction} onCancel={() => setShowForm(false)} />
          </CardContent>
        </Card>
      )}

      <Filters onFiltersChange={handleFiltersChange} />

      {loading && items.length === 0 ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          <SummaryCards summary={summary} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Charts summary={summary} transactions={items} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <TransactionList transactions={items} onDelete={handleDeleteTransaction} loading={loading} />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

export default Dashboard

