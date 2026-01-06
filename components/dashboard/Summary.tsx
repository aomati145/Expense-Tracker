'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ExpenseResponse } from '@/lib/types/api';

interface SummaryProps {
  expenses: ExpenseResponse[];
}

export function Summary({ expenses }: SummaryProps) {
  // Calculate category totals from expenses
  const getCategoryTotals = () => {
    const totals: Record<string, number> = {};
    expenses.forEach(expense => {
      if (!totals[expense.category]) {
        totals[expense.category] = 0;
      }
      totals[expense.category] += expense.amount;
    });
    return Object.entries(totals).map(([category, total]) => ({
      category,
      total,
    }));
  };

  const categoryTotals = getCategoryTotals();
  const sortedCategories = categoryTotals.sort((a, b) => b.total - a.total);

  const categoryColors: Record<string, string> = {
    Food: 'bg-orange-500',
    Transport: 'bg-blue-500',
    Shopping: 'bg-purple-500',
    Bills: 'bg-green-500',
    Others: 'bg-gray-500',
  };

  if (sortedCategories.length === 0) {
    return (
      <Card className="border-zinc-200">
        <CardHeader>
          <CardTitle className="text-zinc-900">Spending by Category</CardTitle>
          <CardDescription>Total expenses breakdown</CardDescription>
        </CardHeader>
        <CardContent className="py-8">
          <div className="text-center text-sm text-zinc-500">
            No expenses to display yet
          </div>
        </CardContent>
      </Card>
    );
  }

  const maxTotal = sortedCategories[0].total;

  return (
    <Card className="border-zinc-200">
      <CardHeader>
        <CardTitle className="text-zinc-900">Spending by Category</CardTitle>
        <CardDescription>Total expenses breakdown</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {sortedCategories.map(({ category, total }) => {
          const percentage = (total / maxTotal) * 100;

          return (
            <div key={category} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${categoryColors[category] || 'bg-gray-500'}`} />
                  <span className="text-sm font-medium text-zinc-900">{category}</span>
                </div>
                <Badge variant="secondary" className="font-semibold">
                  ${total.toLocaleString()}
                </Badge>
              </div>
              <div className="w-full bg-zinc-100 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full ${categoryColors[category] || 'bg-gray-500'} transition-all duration-500 rounded-full`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
