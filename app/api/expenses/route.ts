import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';
import type { CreateExpenseRequest, ExpenseResponse, ApiError } from '@/lib/types/api';

// GET /api/expenses - Get all expenses with optional filters
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    // Build where clause based on filters
    const where: Prisma.ExpenseWhereInput = {};

    if (category && category !== 'all') {
      where.category = category;
    }

    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        where.date.gte = new Date(startDate);
      }
      if (endDate) {
        where.date.lte = new Date(endDate);
      }
    }

    const expenses = await prisma.expense.findMany({
      where,
      orderBy: {
        date: 'desc',
      },
    });

    const response: ExpenseResponse[] = expenses.map((expense) => ({
      id: expense.id,
      amount: expense.amount,
      category: expense.category,
      description: expense.description,
      date: expense.date.toISOString(),
      createdAt: expense.createdAt.toISOString(),
    }));

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('GET /api/expenses error:', error);
    const errorResponse: ApiError = {
      error: 'Failed to fetch expenses',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
    return NextResponse.json(errorResponse, { status: 500 });
  }
}

// POST /api/expenses - Create new expense
export async function POST(request: NextRequest) {
  try {
    const body: CreateExpenseRequest = await request.json();

    // Validate required fields
    if (!body.amount || body.amount <= 0) {
      const error: ApiError = {
        error: 'Invalid amount',
        details: 'Amount must be a positive number',
      };
      return NextResponse.json(error, { status: 400 });
    }

    if (!body.category || body.category.trim() === '') {
      const error: ApiError = {
        error: 'Invalid category',
        details: 'Category is required',
      };
      return NextResponse.json(error, { status: 400 });
    }

    if (!body.description || body.description.trim() === '') {
      const error: ApiError = {
        error: 'Invalid description',
        details: 'Description is required',
      };
      return NextResponse.json(error, { status: 400 });
    }

    if (!body.date) {
      const error: ApiError = {
        error: 'Invalid date',
        details: 'Date is required',
      };
      return NextResponse.json(error, { status: 400 });
    }

    // Validate date format
    const date = new Date(body.date);
    if (isNaN(date.getTime())) {
      const error: ApiError = {
        error: 'Invalid date format',
        details: 'Date must be a valid ISO date string',
      };
      return NextResponse.json(error, { status: 400 });
    }

    // Create expense in database
    const expense = await prisma.expense.create({
      data: {
        amount: body.amount,
        category: body.category.trim(),
        description: body.description.trim(),
        date: date,
      },
    });

    // Transform to API response format
    const response: ExpenseResponse = {
      id: expense.id,
      amount: expense.amount,
      category: expense.category,
      description: expense.description,
      date: expense.date.toISOString(),
      createdAt: expense.createdAt.toISOString(),
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('POST /api/expenses error:', error);
    const errorResponse: ApiError = {
      error: 'Failed to create expense',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
    return NextResponse.json(errorResponse, { status: 500 });
  }
}
