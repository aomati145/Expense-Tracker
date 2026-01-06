// API Request & Response Types

export interface CreateExpenseRequest {
  amount: number;
  category: string;
  description: string;
  date: string; // ISO date string
}

export interface UpdateExpenseRequest {
  amount?: number;
  category?: string;
  description?: string;
  date?: string; // ISO date string
}

export interface ExpenseResponse {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: string;
}

export interface GetExpensesQuery {
  category?: string;
  startDate?: string;
  endDate?: string;
}

export interface ApiError {
  error: string;
  details?: string;
}

export interface ApiSuccess<T = unknown> {
  success: boolean;
  data: T;
}
