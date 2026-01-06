'use client';

import { useState, useEffect } from 'react';
import { Calendar, TrendingDown, Wallet, Loader2 } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { CategoryBarChart } from '@/components/dashboard/CategoryBarChart';
import { TrendsLineChart } from '@/components/dashboard/TrendsLineChart';
import { Summary } from '@/components/dashboard/Summary';
import { getExpenses } from '@/lib/api/expenses';
import type { ExpenseResponse } from '@/lib/types/api';

export default function Dashboard() {
  const [expenses, setExpenses] = useState<ExpenseResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const data = await getExpenses();
        setExpenses(data);
      } catch (error) {
        console.error('Failed to fetch expenses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  // Calculate totals
  const getTodayTotal = () => {
    const today = new Date().toISOString().split('T')[0];
    return expenses
      .filter(expense => expense.date.split('T')[0] === today)
      .reduce((sum, expense) => sum + expense.amount, 0);
  };

  const getWeekTotal = () => {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    return expenses
      .filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= weekAgo && expenseDate <= today;
      })
      .reduce((sum, expense) => sum + expense.amount, 0);
  };

  const getMonthTotal = () => {
    const today = new Date();
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    return expenses
      .filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= monthAgo && expenseDate <= today;
      })
      .reduce((sum, expense) => sum + expense.amount, 0);
  };

  const todayTotal = getTodayTotal();
  const weekTotal = getWeekTotal();
  const monthTotal = getMonthTotal();

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 text-zinc-400 mx-auto animate-spin" />
          <p className="text-lg font-medium text-zinc-900">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-zinc-300 text-lg">
              Track and manage your expenses at a glance
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <StatCard
            title="Today's Expenses"
            value={`$${todayTotal.toLocaleString()}`}
            icon={Calendar}
            iconColor="bg-blue-600"
            trend={{
              value: expenses.length > 0 ? 'Active' : 'No expenses yet',
              isPositive: expenses.length > 0,
            }}
          />
          <StatCard
            title="This Week"
            value={`$${weekTotal.toLocaleString()}`}
            icon={TrendingDown}
            iconColor="bg-purple-600"
            trend={{
              value: `${expenses.filter(e => {
                const expenseDate = new Date(e.date);
                const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                return expenseDate >= weekAgo;
              }).length} transactions`,
              isPositive: true,
            }}
          />
          <StatCard
            title="This Month"
            value={`$${monthTotal.toLocaleString()}`}
            icon={Wallet}
            iconColor="bg-orange-600"
            trend={{
              value: `${expenses.filter(e => {
                const expenseDate = new Date(e.date);
                const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
                return expenseDate >= monthAgo;
              }).length} transactions`,
              isPositive: true,
            }}
          />
        </div>

        {/* Charts & Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Charts Section - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            <CategoryBarChart expenses={expenses} />
            <TrendsLineChart expenses={expenses} days={30} />
          </div>

          {/* Summary Section - Takes 1 column */}
          <div className="lg:col-span-1">
            <Summary expenses={expenses} />
          </div>
        </div>
      </div>
    </div>
  );
}
