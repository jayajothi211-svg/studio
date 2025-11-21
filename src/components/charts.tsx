'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart, ResponsiveContainer, Legend } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { WasteData } from '@/lib/types';

const chartConfig = {
  collected: {
    label: 'Collected (kg)',
    color: 'hsl(var(--chart-1))',
  },
  total: {
    label: 'Total Waste (kg)',
    color: 'hsl(var(--chart-2))',
  },
  recyclable: {
    label: 'Recyclable (kg)',
    color: 'hsl(var(--chart-1))',
  },
};

export function WasteDistributionChart({ data }: { data: WasteData[] }) {
  return (
    <div className="h-64 w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart accessibilityLayer data={data}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="type"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="collected" fill="var(--color-collected)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

export function RecyclingTrendChart({ data }: { data: any[] }) {
    return (
      <div className="h-80 w-full">
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <LineChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
            />
            <YAxis />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <Legend />
            <Line dataKey="total" type="monotone" stroke="var(--color-total)" strokeWidth={2} dot={false} />
            <Line dataKey="recyclable" type="monotone" stroke="var(--color-recyclable)" strokeWidth={2} dot={false} />
            </LineChart>
        </ChartContainer>
      </div>
    );
  }
