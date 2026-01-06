# Expense Tracker

A modern, full-stack expense tracking application built with Next.js 16, TypeScript, Prisma, and PostgreSQL. Track, categorize, and analyze your expenses with an intuitive dashboard and powerful filtering capabilities.

## Features

### Core Functionality
- **Record Expenses** - Add, edit, and delete expenses with ease
- **Categorization** - Organize expenses into categories (Food, Transport, Shopping, Bills, Others)
- **Dashboard Analytics** - View summaries for Today, This Week, and This Month
- **Visual Charts** - Interactive bar charts and trend lines powered by Recharts
- **Advanced Filtering** - Filter by category, search by description, and date range
- **Smart Sorting** - Sort expenses by date or amount (ascending/descending)
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

### User Experience
- Clean, modern UI with Shadcn UI components
- Real-time form validation
- Toast notifications for user actions
- Confirmation dialogs for destructive actions
- Loading states and error handling
- Smooth animations and transitions

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - Latest React features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Shadcn UI** - High-quality UI components
- **Recharts** - Data visualization
- **Lucide Icons** - Modern icon library
- **date-fns** - Date formatting utilities

### Backend
- **Prisma ORM** - Type-safe database client
- **PostgreSQL** - Production database
- **Next.js API Routes** - RESTful API endpoints
- **Zod** - Runtime type validation

## Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v14 or higher)

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd expense-tracker
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE_NAME"
```

Example:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/expense_tracker"
```

4. **Set up the database**

Run Prisma migrations to create the database schema:
```bash
npx prisma migrate dev
```

5. **Generate Prisma Client**
```bash
npx prisma generate
```

## Running the Application

### Development Mode
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

### Database Management
```bash
# Open Prisma Studio (Database GUI)
npx prisma studio

# Create a new migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset
```

## Project Structure

```
expense-tracker/
├── app/
│   ├── page.tsx                    # Dashboard page
│   ├── expenses/
│   │   └── page.tsx                # Expenses management page
│   ├── api/
│   │   └── expenses/
│   │       ├── route.ts            # GET, POST /api/expenses
│   │       └── [id]/route.ts       # GET, PUT, DELETE /api/expenses/:id
│   ├── layout.tsx                  # Root layout
│   └── globals.css                 # Global styles
├── components/
│   ├── ui/                         # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   ├── alert-dialog.tsx
│   │   └── ...
│   ├── dashboard/
│   │   ├── StatCard.tsx            # Dashboard stat cards
│   │   ├── CategoryBarChart.tsx    # Category breakdown chart
│   │   ├── TrendsLineChart.tsx     # Spending trends chart
│   │   └── Summary.tsx             # Category summary
│   ├── expenses/
│   │   ├── ExpenseForm.tsx         # Add/Edit expense form
│   │   ├── ExpenseTable.tsx        # Expenses data table
│   │   ├── FilterBar.tsx           # Search, filter, sort controls
│   │   └── DeleteExpenseDialog.tsx # Delete confirmation
│   ├── Navigation.tsx              # Top navigation bar
│   └── DateRangePicker.tsx         # Date range selector
├── lib/
│   ├── api/
│   │   └── expenses.ts             # API client functions
│   ├── types/
│   │   └── api.ts                  # TypeScript types
│   ├── prisma.ts                   # Prisma client singleton
│   ├── mock-data.ts                # Category definitions
│   └── utils.ts                    # Utility functions
├── prisma/
│   ├── schema.prisma               # Database schema
│   └── migrations/                 # Database migrations
├── .env                            # Environment variables
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

## API Routes

### Expenses

#### `GET /api/expenses`
Get all expenses with optional filters

**Query Parameters:**
- `category` - Filter by category
- `startDate` - Filter by start date (ISO string)
- `endDate` - Filter by end date (ISO string)

**Response:**
```json
[
  {
    "id": "clx123...",
    "amount": 450,
    "category": "Food",
    "description": "Lunch at cafe",
    "date": "2025-01-05T00:00:00.000Z",
    "createdAt": "2025-01-05T10:30:00.000Z"
  }
]
```

#### `POST /api/expenses`
Create a new expense

**Request Body:**
```json
{
  "amount": 450,
  "category": "Food",
  "description": "Lunch at cafe",
  "date": "2025-01-05T00:00:00.000Z"
}
```

#### `GET /api/expenses/:id`
Get a single expense by ID

#### `PUT /api/expenses/:id`
Update an expense

**Request Body:**
```json
{
  "amount": 500,
  "category": "Food",
  "description": "Updated description",
  "date": "2025-01-05T00:00:00.000Z"
}
```

#### `DELETE /api/expenses/:id`
Delete an expense

## Database Schema

```prisma
model Expense {
  id          String   @id @default(cuid())
  amount      Float
  category    String
  description String
  date        DateTime
  createdAt   DateTime @default(now())

  @@index([date])
  @@index([category])
}
```

## Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint

# Database
npx prisma studio    # Open Prisma Studio
npx prisma migrate dev   # Run migrations
npx prisma generate  # Generate Prisma Client
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/db` |

## Features in Detail

### Dashboard Page (`/`)
- **Stat Cards**: Today's, This Week's, and This Month's expense totals
- **Category Bar Chart**: Visual breakdown of expenses by category
- **Trends Line Chart**: 30-day spending trend visualization
- **Category Summary**: Detailed breakdown with progress bars

### Expenses Page (`/expenses`)
- **Add/Edit Form**: Create or update expenses
- **Filter Bar**:
  - Search by description
  - Filter by category
  - Sort by date/amount
  - Date range picker
- **Expenses Table**:
  - Sortable columns
  - Inline edit/delete actions
  - Color-coded category badges
  - Summary footer

## Color Scheme

- **Food**: Orange (`bg-orange-500`)
- **Transport**: Blue (`bg-blue-500`)
- **Shopping**: Purple (`bg-purple-500`)
- **Bills**: Green (`bg-green-500`)
- **Others**: Gray (`bg-gray-500`)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [Prisma](https://www.prisma.io/)
- [Shadcn UI](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)

---

Built with Next.js 16 + TypeScript + Tailwind CSS + Prisma + PostgreSQL
