export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface Category {
  name: string;
  color: string;
}



export const categories: Category[] = [
  { name: 'Food', color: 'bg-orange-500' },
  { name: 'Transport', color: 'bg-blue-500' },
  { name: 'Shopping', color: 'bg-purple-500' },
  { name: 'Bills', color: 'bg-green-500' },
  { name: 'Others', color: 'bg-gray-500' },
];

