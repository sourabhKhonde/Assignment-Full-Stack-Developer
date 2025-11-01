import { format } from 'date-fns'
import { Trash2, TrendingUp, TrendingDown } from 'lucide-react'
import { Button } from './ui/Button'
import { Loader2 } from 'lucide-react'

export default function TransactionList({ transactions, onDelete, loading }) {
  if (loading && transactions?.length === 0) {
    return (
      <div className="flex justify-center items-center py-8">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    )
  }

  if (transactions?.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No transactions found. Add your first transaction to get started!
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {
      transactions && transactions.length > 0 && transactions?.map((transaction) => (
        <div
          key={transaction._id}
          className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-4 flex-1">
            <div
              className={`p-2 rounded-full ${
                transaction.type === 'income'
                  ? 'bg-green-100 text-green-600'
                  : 'bg-red-100 text-red-600'
              }`}
            >
              {transaction.type === 'income' ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900">{transaction.description}</div>
              <div className="text-sm text-gray-500">
                {transaction.category} • {format(new Date(transaction.date), 'MMM dd, yyyy')}
              </div>
            </div>
            <div className="text-right">
              <div
                className={`font-semibold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toFixed(2)}
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(transaction._id)}
            className="ml-4 text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ))}
    </div>
  )
}

