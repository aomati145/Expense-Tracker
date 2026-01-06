'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { ExpenseResponse } from '@/lib/types/api';

interface CategoryBarChartProps {
  expenses: ExpenseResponse[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: '#f97316', // orange-500
  Transport: '#3b82f6', // blue-500
  Shopping: '#a855f7', // purple-500
  Bills: '#22c55e', // green-500
  Others: '#6b7280', // gray-500
};

export function CategoryBarChart({ expenses }: CategoryBarChartProps) {
  // Transform expenses into category totals
  const getCategoryData = () => {
    const categoryTotals: Record<string, number> = {};

    expenses.forEach(expense => {
      if (!categoryTotals[expense.category]) {
        categoryTotals[expense.category] = 0;
      }
      categoryTotals[expense.category] += expense.amount;
    });

    // Convert to array format for Recharts
    return Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        color: CATEGORY_COLORS[category] || CATEGORY_COLORS.Others,
      }))
      .sort((a, b) => b.amount - a.amount);
  };

  const data = getCategoryData();

  if (data.length === 0) {
    return (
      <Card className="border-zinc-200">
        <CardHeader>
          <CardTitle className="text-zinc-900">Expenses by Category</CardTitle>
          <CardDescription>Visual breakdown of spending across categories</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <p className="text-sm text-zinc-500">No expense data to display</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-zinc-200 hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-zinc-900">Expenses by Category</CardTitle>
        <CardDescription>Visual breakdown of spending across categories</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
            <XAxis
              dataKey="category"
              tick={{ fill: '#71717a', fontSize: 12 }}
              tickLine={{ stroke: '#d4d4d8' }}
            />
            <YAxis
              tick={{ fill: '#71717a', fontSize: 12 }}
              tickLine={{ stroke: '#d4d4d8' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e4e4e7',
                borderRadius: '8px',
                padding: '8px 12px',
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Amount']}
              labelStyle={{ color: '#18181b', fontWeight: 600 }}
            />
            <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
