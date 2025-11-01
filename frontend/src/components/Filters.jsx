import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card'
import { Select } from './ui/Select'
import { Input } from './ui/Input'
import { Button } from './ui/Button'
import { X } from 'lucide-react'

const CATEGORIES = [
  'Salary', 'Freelance', 'Investment', 'Gift', 'Groceries', 'Rent', 'Utilities',
  'Transportation', 'Entertainment', 'Dining', 'Shopping', 'Healthcare', 'Other'
]

export default function Filters({ onFiltersChange }) {
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    startDate: '',
    endDate: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleApply = () => {
    const activeFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value !== '')
    )
    onFiltersChange(activeFilters)
  }

  const handleClear = () => {
    const emptyFilters = {
      type: '',
      category: '',
      startDate: '',
      endDate: '',
    }
    setFilters(emptyFilters)
    onFiltersChange({})
  }

  const hasActiveFilters = Object.values(filters).some((value) => value !== '')

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <Select name="type" value={filters.type} onChange={handleChange}>
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <Select name="category" value={filters.category} onChange={handleChange}>
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <Input type="date" name="startDate" value={filters.startDate} onChange={handleChange} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <Input type="date" name="endDate" value={filters.endDate} onChange={handleChange} />
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <Button onClick={handleApply}>Apply Filters</Button>
          {hasActiveFilters && (
            <Button variant="outline" onClick={handleClear} className="flex items-center gap-2">
              <X className="w-4 h-4" />
              Clear
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

