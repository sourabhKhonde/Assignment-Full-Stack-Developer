import { Card, CardHeader, CardTitle, CardContent } from './ui/Card'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'

export default function SummaryCards({ summary }) {
  console.log(summary, "summary");
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <Card className="border-green-200 bg-green-50">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-green-900">Total Income</CardTitle>
          <TrendingUp className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-700">₹{summary?.totalIncome?.toFixed(2)}</div>
        </CardContent>
      </Card>

      <Card className="border-red-200 bg-red-50">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-red-900">Total Expense</CardTitle>
          <TrendingDown className="h-4 w-4 text-red-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-700">₹{summary?.totalExpense?.toFixed(2)}</div>
        </CardContent>
      </Card>

      <Card className={`border-2 ${summary?.balance >= 0 ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}`}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className={`text-sm font-medium ${summary?.balance >= 0 ? 'text-green-900' : 'text-red-900'}`}>
            Balance
          </CardTitle>
          <Wallet className={`h-4 w-4 ${summary?.balance >= 0 ? 'text-green-600' : 'text-red-600'}`} />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${summary?.balance >= 0 ? 'text-green-700' : 'text-red-700'}`}>
            ₹{summary?.balance?.toFixed(2)}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

