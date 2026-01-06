# API Testing Guide

All API routes are now complete and ready for testing!

## Base URL
```
http://localhost:3000/api/expenses
```

## Endpoints

### 1. CREATE Expense - POST /api/expenses

**Request:**
```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 450,
    "category": "Food",
    "description": "Lunch at cafe",
    "date": "2025-01-05"
  }'
```

**Expected Response (201):**
```json
{
  "id": "clxxxxxxxxxxxxxx",
  "amount": 450,
  "category": "Food",
  "description": "Lunch at cafe",
  "date": "2025-01-05T00:00:00.000Z",
  "createdAt": "2025-01-05T18:30:00.000Z"
}
```

**Validation Errors (400):**
- Missing or invalid amount: `{"error": "Invalid amount", "details": "Amount must be a positive number"}`
- Missing category: `{"error": "Invalid category", "details": "Category is required"}`
- Missing description: `{"error": "Invalid description", "details": "Description is required"}`
- Invalid date: `{"error": "Invalid date format", "details": "Date must be a valid ISO date string"}`

---

### 2. GET All Expenses - GET /api/expenses

**Request (All expenses):**
```bash
curl http://localhost:3000/api/expenses
```

**Request (With filters):**
```bash
# Filter by category
curl "http://localhost:3000/api/expenses?category=Food"

# Filter by date range
curl "http://localhost:3000/api/expenses?startDate=2025-01-01&endDate=2025-01-31"

# Combine filters
curl "http://localhost:3000/api/expenses?category=Food&startDate=2025-01-01&endDate=2025-01-05"
```

**Expected Response (200):**
```json
[
  {
    "id": "clxxxxxxxxxxxxxx",
    "amount": 450,
    "category": "Food",
    "description": "Lunch at cafe",
    "date": "2025-01-05T00:00:00.000Z",
    "createdAt": "2025-01-05T18:30:00.000Z"
  },
  {
    "id": "clyyyyyyyyyyyyyy",
    "amount": 250,
    "category": "Food",
    "description": "Coffee",
    "date": "2025-01-04T00:00:00.000Z",
    "createdAt": "2025-01-04T10:15:00.000Z"
  }
]
```

---

### 3. GET Single Expense - GET /api/expenses/[id]

**Request:**
```bash
curl http://localhost:3000/api/expenses/clxxxxxxxxxxxxxx
```

**Expected Response (200):**
```json
{
  "id": "clxxxxxxxxxxxxxx",
  "amount": 450,
  "category": "Food",
  "description": "Lunch at cafe",
  "date": "2025-01-05T00:00:00.000Z",
  "createdAt": "2025-01-05T18:30:00.000Z"
}
```

**Not Found (404):**
```json
{
  "error": "Expense not found",
  "details": "No expense found with id: invalid-id"
}
```

---

### 4. UPDATE Expense - PUT /api/expenses/[id]

**Request (Update all fields):**
```bash
curl -X PUT http://localhost:3000/api/expenses/clxxxxxxxxxxxxxx \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 500,
    "category": "Food",
    "description": "Dinner at restaurant",
    "date": "2025-01-05"
  }'
```

**Request (Partial update):**
```bash
# Update only amount
curl -X PUT http://localhost:3000/api/expenses/clxxxxxxxxxxxxxx \
  -H "Content-Type: application/json" \
  -d '{"amount": 600}'

# Update only description
curl -X PUT http://localhost:3000/api/expenses/clxxxxxxxxxxxxxx \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description"}'
```

**Expected Response (200):**
```json
{
  "id": "clxxxxxxxxxxxxxx",
  "amount": 600,
  "category": "Food",
  "description": "Updated description",
  "date": "2025-01-05T00:00:00.000Z",
  "createdAt": "2025-01-05T18:30:00.000Z"
}
```

**Not Found (404):**
```json
{
  "error": "Expense not found",
  "details": "No expense found with id: invalid-id"
}
```

---

### 5. DELETE Expense - DELETE /api/expenses/[id]

**Request:**
```bash
curl -X DELETE http://localhost:3000/api/expenses/clxxxxxxxxxxxxxx
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Expense deleted successfully"
}
```

**Not Found (404):**
```json
{
  "error": "Expense not found",
  "details": "No expense found with id: invalid-id"
}
```

---

## Testing with Browser Console

Open http://localhost:3000 and use the browser console:

### Create Expense
```javascript
fetch('/api/expenses', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    amount: 450,
    category: 'Food',
    description: 'Lunch at cafe',
    date: '2025-01-05'
  })
})
.then(r => r.json())
.then(console.log)
```

### Get All Expenses
```javascript
fetch('/api/expenses')
  .then(r => r.json())
  .then(console.log)
```

### Get With Filters
```javascript
fetch('/api/expenses?category=Food&startDate=2025-01-01')
  .then(r => r.json())
  .then(console.log)
```

### Update Expense (replace ID)
```javascript
fetch('/api/expenses/YOUR_EXPENSE_ID', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ amount: 600 })
})
.then(r => r.json())
.then(console.log)
```

### Delete Expense (replace ID)
```javascript
fetch('/api/expenses/YOUR_EXPENSE_ID', {
  method: 'DELETE'
})
.then(r => r.json())
.then(console.log)
```

---

## HTTP Status Codes

| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Validation error (invalid data) |
| 404 | Not Found | Expense ID doesn't exist |
| 500 | Server Error | Database or unexpected error |

---

## Error Response Format

All errors follow this structure:
```json
{
  "error": "Error title",
  "details": "Detailed error message"
}
```

---

## Query Parameters for GET /api/expenses

| Parameter | Type | Example | Description |
|-----------|------|---------|-------------|
| category | string | `?category=Food` | Filter by category name |
| startDate | ISO date | `?startDate=2025-01-01` | Filter expenses from this date |
| endDate | ISO date | `?endDate=2025-01-31` | Filter expenses until this date |

**Note:** Use `category=all` to get all categories (same as omitting the parameter)

---

## Testing Checklist

- [ ] Create a new expense (POST)
- [ ] Verify it appears in the list (GET all)
- [ ] Filter by category (GET with query)
- [ ] Filter by date range (GET with dates)
- [ ] Get single expense by ID (GET /[id])
- [ ] Update expense amount (PUT)
- [ ] Update expense description (PUT)
- [ ] Verify updates persisted (GET /[id])
- [ ] Delete expense (DELETE)
- [ ] Verify deletion (GET /[id] should return 404)
- [ ] Test validation errors (try creating with missing fields)
- [ ] Test 404 errors (try updating/deleting non-existent ID)

---

## Database Verification

Check the database directly:
```bash
cd "/Users/atikun/Desktop/ Expense Tracker/expense-tracker"
npx prisma studio
```

This opens a GUI at http://localhost:5555 where you can see all expenses in the database.
