'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { format, subDays, eachDayOfInterval } from 'date-fns';
import type { ExpenseResponse } from '@/lib/types/api';

interface TrendsLineChartProps {
  expenses: ExpenseResponse[];
  days?: number;
}

export function TrendsLineChart({ expenses, days = 30 }: TrendsLineChartProps) {
  // Get date range
  const endDate = new Date();
  const startDate = subDays(endDate, days - 1);

  // Create array of all dates in range
  const dateRange = eachDayOfInterval({ start: startDate, end: endDate });

  // Group expenses by date
  const getDailyData = () => {
    const dailyTotals: Record<string, number> = {};

    // Initialize all dates with 0
    dateRange.forEach(date => {
      const dateKey = format(date, 'yyyy-MM-dd');
      dailyTotals[dateKey] = 0;
    });

    // Add expense amounts to corresponding dates
    expenses.forEach(expense => {
      const dateKey = expense.date.split('T')[0];
      if (dailyTotals[dateKey] !== undefined) {
        dailyTotals[dateKey] += expense.amount;
      }
    });

    // Convert to array format for Recharts
    return Object.entries(dailyTotals)
      .map(([date, amount]) => ({
        date: format(new Date(date), 'MMM dd'),
        fullDate: date,
        amount,
      }))
      .sort((a, b) => a.fullDate.localeCompare(b.fullDate));
  };

  const data = getDailyData();

  if (expenses.length === 0) {
    return (
      <Card className="border-zinc-200">
        <CardHeader>
          <CardTitle className="text-zinc-900">Spending Trends</CardTitle>
          <CardDescription>Daily expense trends over the last {days} days</CardDescription>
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
        <CardTitle className="text-zinc-900">Spending Trends</CardTitle>
        <CardDescription>Daily expense trends over the last {days} days</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
            <XAxis
              dataKey="date"
              tick={{ fill: '#71717a', fontSize: 11 }}
              tickLine={{ stroke: '#d4d4d8' }}
              interval={days > 14 ? 'preserveStartEnd' : 0}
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
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Total']}
              labelStyle={{ color: '#18181b', fontWeight: 600 }}
            />
            <Area
              type="monotone"
              dataKey="amount"
              stroke="#6366f1"
              strokeWidth={2}
              fill="url(#colorAmount)"
              dot={{ fill: '#6366f1', r: 3 }}
              activeDot={{ r: 5, fill: '#4f46e5' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
