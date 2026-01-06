'use client';

import { useState } from 'react';
import { ExpenseForm } from '@/components/expenses/ExpenseForm';
import { ExpenseTable } from '@/components/expenses/ExpenseTable';
import { FilterBar } from '@/components/expenses/FilterBar';
import { DeleteExpenseDialog } from '@/components/expenses/DeleteExpenseDialog';
import { Receipt } from 'lucide-react';
import { toast } from 'sonner';
import type { ExpenseResponse } from '@/lib/types/api';

export default function ExpensesPage() {
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    sortBy: 'date-desc',
  });
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editingExpense, setEditingExpense] = useState<ExpenseResponse | null>(null);
  const [deletingExpenseId, setDeletingExpenseId] = useState<string | null>(null);
  const [deletingExpenseDesc, setDeletingExpenseDesc] = useState<string>('');

  const handleExpenseSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
    setEditingExpense(null);

    if (editingExpense) {
      toast.success('Expense updated successfully!');
    } else {
      toast.success('Expense added successfully!');
    }
  };

  const handleEdit = (expense: ExpenseResponse) => {
    setEditingExpense(expense);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteClick = (id: string, description?: string) => {
    setDeletingExpenseId(id);
    setDeletingExpenseDesc(description || '');
  };

  const handleDeleteSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
    toast.success('Expense deleted successfully!');
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/10 backdrop-blur-sm p-3">
              <Receipt className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h1 className="text-4xl font-bold tracking-tight">Expenses</h1>
              <p className="text-zinc-300 text-lg">
                Manage and track all your expenses in one place
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Add/Edit Expense Form */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <ExpenseForm
            editingExpense={editingExpense}
            onSuccess={handleExpenseSuccess}
            onCancel={handleCancelEdit}
          />
        </div>

        {/* Filter Bar */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <FilterBar onFilterChange={setFilters} />
        </div>

        {/* Expenses Table */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-900">
          <ExpenseTable
            filters={filters}
            refreshTrigger={refreshTrigger}
            onEdit={handleEdit}
            onDelete={(id) => {
              // Find the expense to get its description
              handleDeleteClick(id);
            }}
          />
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <DeleteExpenseDialog
        expenseId={deletingExpenseId}
        expenseDescription={deletingExpenseDesc}
        open={!!deletingExpenseId}
        onOpenChange={(open) => !open && setDeletingExpenseId(null)}
        onSuccess={handleDeleteSuccess}
      />
    </div>
  );
}
