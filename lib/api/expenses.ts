import type { CreateExpenseRequest, UpdateExpenseRequest, ExpenseResponse } from '@/lib/types/api';

const API_BASE = '/api/expenses';

export async function getExpenses(filters?: {
  category?: string;
  startDate?: string;
  endDate?: string;
}): Promise<ExpenseResponse[]> {
  const params = new URLSearchParams();

  if (filters?.category && filters.category !== 'all') {
    params.append('category', filters.category);
  }
  if (filters?.startDate) {
    params.append('startDate', filters.startDate);
  }
  if (filters?.endDate) {
    params.append('endDate', filters.endDate);
  }

  const url = params.toString() ? `${API_BASE}?${params.toString()}` : API_BASE;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to fetch expenses');
  }

  return response.json();
}

export async function getExpenseById(id: string): Promise<ExpenseResponse> {
  const response = await fetch(`${API_BASE}/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Expense not found');
    }
    throw new Error('Failed to fetch expense');
  }

  return response.json();
}

export async function createExpense(data: CreateExpenseRequest): Promise<ExpenseResponse> {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create expense');
  }

  return response.json();
}

export async function updateExpense(
  id: string,
  data: UpdateExpenseRequest
): Promise<ExpenseResponse> {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to update expense');
  }

  return response.json();
}

export async function deleteExpense(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to delete expense');
  }
}
