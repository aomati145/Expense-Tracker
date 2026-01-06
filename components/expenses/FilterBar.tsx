'use client';

import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal } from 'lucide-react';
import { categories } from '@/lib/mock-data';
import { DateRangePicker } from '@/components/DateRangePicker';
import { DateRange } from 'react-day-picker';

interface FilterBarProps {
  onFilterChange?: (filters: {
    search: string;
    category: string;
    sortBy: string;
    dateRange?: DateRange;
  }) => void;
}

export function FilterBar({ onFilterChange }: FilterBarProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  const handleFilterChange = (updates: Partial<{
    search: string;
    category: string;
    sortBy: string;
    dateRange: DateRange | undefined;
  }>) => {
    const newFilters = {
      search: updates.search ?? search,
      category: updates.category ?? category,
      sortBy: updates.sortBy ?? sortBy,
      dateRange: updates.dateRange !== undefined ? updates.dateRange : dateRange,
    };

    if (updates.search !== undefined) setSearch(updates.search);
    if (updates.category !== undefined) setCategory(updates.category);
    if (updates.sortBy !== undefined) setSortBy(updates.sortBy);
    if (updates.dateRange !== undefined) setDateRange(updates.dateRange);

    onFilterChange?.(newFilters);
  };

  const hasActiveFilters = search || category !== 'all' || dateRange;

  return (
    <div className="bg-white border border-zinc-200 rounded-lg p-4 space-y-4">
      <div className="flex items-center gap-2 text-zinc-900">
        <SlidersHorizontal className="h-5 w-5" />
        <h3 className="font-semibold">Filter & Sort</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <Input
            placeholder="Search expenses..."
            value={search}
            onChange={(e) => handleFilterChange({ search: e.target.value })}
            className="pl-10 border-zinc-300 focus:border-zinc-900 focus:ring-zinc-900"
          />
        </div>

        {/* Category Filter */}
        <Select value={category} onValueChange={(value) => handleFilterChange({ category: value })}>
          <SelectTrigger className="border-zinc-300 focus:border-zinc-900 focus:ring-zinc-900">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.name} value={cat.name.toLowerCase()}>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                  {cat.name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort By */}
        <Select value={sortBy} onValueChange={(value) => handleFilterChange({ sortBy: value })}>
          <SelectTrigger className="border-zinc-300 focus:border-zinc-900 focus:ring-zinc-900">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date-desc">Date (Newest First)</SelectItem>
            <SelectItem value="date-asc">Date (Oldest First)</SelectItem>
            <SelectItem value="amount-desc">Amount (High to Low)</SelectItem>
            <SelectItem value="amount-asc">Amount (Low to High)</SelectItem>
          </SelectContent>
        </Select>

        {/* Date Range Picker */}
        <DateRangePicker
          dateRange={dateRange}
          onDateRangeChange={(range) => handleFilterChange({ dateRange: range })}
        />
      </div>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setSearch('');
            setCategory('all');
            setSortBy('date-desc');
            setDateRange(undefined);
            onFilterChange?.({ search: '', category: 'all', sortBy: 'date-desc', dateRange: undefined });
          }}
          className="text-zinc-600 hover:text-zinc-900"
        >
          Clear All Filters
        </Button>
      )}
    </div>
  );
}
