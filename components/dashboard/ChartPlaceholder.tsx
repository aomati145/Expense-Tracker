'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp } from 'lucide-react';

interface ChartPlaceholderProps {
  title: string;
  description: string;
  type?: 'bar' | 'line';
}

export function ChartPlaceholder({ title, description, type = 'bar' }: ChartPlaceholderProps) {
  const Icon = type === 'bar' ? BarChart3 : TrendingUp;

  return (
    <Card className="border-zinc-200 hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-zinc-900">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] rounded-lg bg-gradient-to-br from-zinc-50 to-zinc-100 border-2 border-dashed border-zinc-300 flex items-center justify-center group hover:from-zinc-100 hover:to-zinc-200 transition-all">
          <div className="text-center space-y-3">
            <div className="mx-auto w-16 h-16 rounded-full bg-zinc-200 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Icon className="h-8 w-8 text-zinc-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900">{type === 'bar' ? 'Bar Chart' : 'Line Chart'}</p>
              <p className="text-xs text-zinc-500 mt-1">Chart visualization coming soon</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
