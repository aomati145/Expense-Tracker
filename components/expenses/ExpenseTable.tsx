'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Edit2, Trash2, Calendar, Loader2 } from 'lucide-react';
import { categories } from '@/lib/mock-data';
import { format as formatDate } from 'date-fns';
import { getExpenses } from '@/lib/api/expenses';
import type { ExpenseResponse } from '@/lib/types/api';
import { DateRange } from 'react-day-picker';

interface ExpenseTableProps {
  filters?: {
    search: string;
    category: string;
    sortBy: string;
    dateRange?: DateRange;
  };
  refreshTrigger?: number;
  onEdit?: (expense: ExpenseResponse) => void;
  onDelete?: (id: string) => void;
}

export function ExpenseTable({ filters, refreshTrigger, onEdit, onDelete }: ExpenseTableProps) {
  const [expenses, setExpenses] = useState<ExpenseResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch expenses from API
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        setLoading(true);
        setError(null);

        // Build API filters
        const apiFilters: {
          category?: string;
          startDate?: string;
          endDate?: string;
        } = {};

        if (filters?.category && filters.category !== 'all') {
          apiFilters.category = filters.category.charAt(0).toUpperCase() + filters.category.slice(1);
        }

        if (filters?.dateRange?.from) {
          apiFilters.startDate = formatDate(filters.dateRange.from, 'yyyy-MM-dd');
        }

        if (filters?.dateRange?.to) {
          apiFilters.endDate = formatDate(filters.dateRange.to, 'yyyy-MM-dd');
        }

        const data = await getExpenses(apiFilters);
        setExpenses(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load expenses');
        console.error('Failed to fetch expenses:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, [refreshTrigger, filters?.category, filters?.dateRange]);

  // Apply search and category filters
  const filteredExpenses = expenses.filter((expense) => {
    // Search filter
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        expense.description.toLowerCase().includes(searchLower) ||
        expense.category.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Category filter
    if (filters?.category && filters.category !== 'all') {
      if (expense.category.toLowerCase() !== filters.category.toLowerCase()) {
        return false;
      }
    }

    return true;
  });

  // Apply sorting
  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    switch (filters?.sortBy) {
      case 'date-desc':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'date-asc':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'amount-desc':
        return b.amount - a.amount;
      case 'amount-asc':
        return a.amount - b.amount;
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
  });

  const getCategoryColor = (categoryName: string) => {
    const category = categories.find((cat) => cat.name === categoryName);
    return category?.color || 'bg-gray-500';
  };

  // Loading state
  if (loading) {
    return (
      <Card className="border-zinc-200">
        <CardContent className="py-12">
          <div className="text-center space-y-3">
            <Loader2 className="h-8 w-8 text-zinc-400 mx-auto animate-spin" />
            <p className="text-sm font-medium text-zinc-900">Loading expenses...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Error state
  if (error) {
    return (
      <Card className="border-zinc-200 border-red-200">
        <CardContent className="py-12">
          <div className="text-center space-y-3">
            <div className="mx-auto w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
              <Calendar className="h-8 w-8 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-red-900">Error loading expenses</p>
              <p className="text-xs text-red-600 mt-1">{error}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Empty state
  if (sortedExpenses.length === 0) {
    return (
      <Card className="border-zinc-200">
        <CardContent className="py-12">
          <div className="text-center space-y-3">
            <div className="mx-auto w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center">
              <Calendar className="h-8 w-8 text-zinc-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900">No expenses found</p>
              <p className="text-xs text-zinc-500 mt-1">
                {filters?.search || filters?.category !== 'all'
                  ? 'Try adjusting your filters'
                  : 'Add your first expense to get started'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-zinc-200 shadow-sm">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50 hover:bg-zinc-50">
                <TableHead className="font-semibold text-zinc-900">Date</TableHead>
                <TableHead className="font-semibold text-zinc-900">Description</TableHead>
                <TableHead className="font-semibold text-zinc-900">Category</TableHead>
                <TableHead className="font-semibold text-zinc-900 text-right">Amount</TableHead>
                <TableHead className="font-semibold text-zinc-900 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedExpenses.map((expense) => (
                <TableRow
                  key={expense.id}
                  className="hover:bg-zinc-50 transition-colors group"
                >
                  <TableCell className="font-medium text-zinc-600">
                    {formatDate(new Date(expense.date), 'MMM dd, yyyy')}
                  </TableCell>
                  <TableCell className="text-zinc-900">{expense.description}</TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={`${getCategoryColor(expense.category)} text-white hover:opacity-90`}
                    >
                      {expense.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold text-zinc-900">
                    ${expense.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit?.(expense)}
                        className="h-8 w-8 p-0 hover:bg-blue-100 hover:text-blue-600"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete?.(expense.id)}
                        className="h-8 w-8 p-0 hover:bg-red-100 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Summary Footer */}
        <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-zinc-600">
              Showing <span className="font-semibold text-zinc-900">{sortedExpenses.length}</span>{' '}
              {sortedExpenses.length === 1 ? 'expense' : 'expenses'}
            </p>
            <p className="text-sm font-semibold text-zinc-900">
              Total: $
              {sortedExpenses
                .reduce((sum, expense) => sum + expense.amount, 0)
                .toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
