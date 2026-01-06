'use client';

import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  iconColor?: string;
}

export function StatCard({ title, value, icon: Icon, trend, iconColor = 'bg-zinc-900' }: StatCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-zinc-200 hover:border-zinc-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-zinc-600">{title}</p>
            <p className="text-3xl font-bold text-zinc-900 tracking-tight">{value}</p>
            {trend && (
              <p className={cn(
                'text-xs font-medium flex items-center gap-1',
                trend.isPositive ? 'text-green-600' : 'text-red-600'
              )}>
                <span>{trend.isPositive ? '↑' : '↓'}</span>
                <span>{trend.value}</span>
              </p>
            )}
          </div>
          <div className={cn(
            'rounded-lg p-3 group-hover:scale-110 transition-transform',
            iconColor
          )}>
            <Icon className="h-5 w-5 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
