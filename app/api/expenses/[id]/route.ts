import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import type { UpdateExpenseRequest, ExpenseResponse, ApiError } from '@/lib/types/api';

// GET /api/expenses/[id] - Get single expense by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const expense = await prisma.expense.findUnique({
      where: { id },
    });

    if (!expense) {
      const error: ApiError = {
        error: 'Expense not found',
        details: `No expense found with id: ${id}`,
      };
      return NextResponse.json(error, { status: 404 });
    }

    const response: ExpenseResponse = {
      id: expense.id,
      amount: expense.amount,
      category: expense.category,
      description: expense.description,
      date: expense.date.toISOString(),
      createdAt: expense.createdAt.toISOString(),
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('GET /api/expenses/[id] error:', error);
    const errorResponse: ApiError = {
      error: 'Failed to fetch expense',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
    return NextResponse.json(errorResponse, { status: 500 });
  }
}

// PUT /api/expenses/[id] - Update expense
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body: UpdateExpenseRequest = await request.json();

    // Check if expense exists
    const existingExpense = await prisma.expense.findUnique({
      where: { id },
    });

    if (!existingExpense) {
      const error: ApiError = {
        error: 'Expense not found',
        details: `No expense found with id: ${id}`,
      };
      return NextResponse.json(error, { status: 404 });
    }

    // Validate fields if provided
    if (body.amount !== undefined && body.amount <= 0) {
      const error: ApiError = {
        error: 'Invalid amount',
        details: 'Amount must be a positive number',
      };
      return NextResponse.json(error, { status: 400 });
    }

    if (body.category !== undefined && body.category.trim() === '') {
      const error: ApiError = {
        error: 'Invalid category',
        details: 'Category cannot be empty',
      };
      return NextResponse.json(error, { status: 400 });
    }

    if (body.description !== undefined && body.description.trim() === '') {
      const error: ApiError = {
        error: 'Invalid description',
        details: 'Description cannot be empty',
      };
      return NextResponse.json(error, { status: 400 });
    }

    // Validate date if provided
    let dateToUpdate: Date | undefined;
    if (body.date) {
      dateToUpdate = new Date(body.date);
      if (isNaN(dateToUpdate.getTime())) {
        const error: ApiError = {
          error: 'Invalid date format',
          details: 'Date must be a valid ISO date string',
        };
        return NextResponse.json(error, { status: 400 });
      }
    }

    // Build update data object
    const updateData: any = {};
    if (body.amount !== undefined) updateData.amount = body.amount;
    if (body.category !== undefined) updateData.category = body.category.trim();
    if (body.description !== undefined) updateData.description = body.description.trim();
    if (dateToUpdate) updateData.date = dateToUpdate;

    // Update expense in database
    const updatedExpense = await prisma.expense.update({
      where: { id },
      data: updateData,
    });

    const response: ExpenseResponse = {
      id: updatedExpense.id,
      amount: updatedExpense.amount,
      category: updatedExpense.category,
      description: updatedExpense.description,
      date: updatedExpense.date.toISOString(),
      createdAt: updatedExpense.createdAt.toISOString(),
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('PUT /api/expenses/[id] error:', error);
    const errorResponse: ApiError = {
      error: 'Failed to update expense',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
    return NextResponse.json(errorResponse, { status: 500 });
  }
}

// DELETE /api/expenses/[id] - Delete expense
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if expense exists
    const existingExpense = await prisma.expense.findUnique({
      where: { id },
    });

    if (!existingExpense) {
      const error: ApiError = {
        error: 'Expense not found',
        details: `No expense found with id: ${id}`,
      };
      return NextResponse.json(error, { status: 404 });
    }

    // Delete expense from database
    await prisma.expense.delete({
      where: { id },
    });

    return NextResponse.json(
      { success: true, message: 'Expense deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE /api/expenses/[id] error:', error);
    const errorResponse: ApiError = {
      error: 'Failed to delete expense',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
    return NextResponse.json(errorResponse, { status: 500 });
  }
}
