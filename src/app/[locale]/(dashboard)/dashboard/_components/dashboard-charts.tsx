"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type DashboardChartsProps = {
  salesTitle: string;
  salesDescription: string;
  ordersTitle: string;
  ordersDescription: string;
  revenueLabel: string;
  ordersLabel: string;
  pendingLabel: string;
  processingLabel: string;
  completedLabel: string;
  cancelledLabel: string;
  months: string[];
};

const salesConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const ordersConfig = {
  count: {
    label: "Orders",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function DashboardCharts({
  salesTitle,
  salesDescription,
  ordersTitle,
  ordersDescription,
  revenueLabel,
  ordersLabel,
  pendingLabel,
  processingLabel,
  completedLabel,
  cancelledLabel,
  months,
}: DashboardChartsProps) {
  const salesData = [
    { month: months[0], revenue: 18500 },
    { month: months[1], revenue: 24300 },
    { month: months[2], revenue: 21800 },
    { month: months[3], revenue: 32600 },
    { month: months[4], revenue: 28900 },
    { month: months[5], revenue: 42350 },
  ];

  const ordersData = [
    { status: pendingLabel, count: 42 },
    { status: processingLabel, count: 68 },
    { status: completedLabel, count: 186 },
    { status: cancelledLabel, count: 30 },
  ];

  const localizedSalesConfig = {
    revenue: {
      ...salesConfig.revenue,
      label: revenueLabel,
    },
  } satisfies ChartConfig;

  const localizedOrdersConfig = {
    count: {
      ...ordersConfig.count,
      label: ordersLabel,
    },
  } satisfies ChartConfig;

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader>
          <div className="w-full min-h-[76px] flex flex-col justify-center rounded-xl border border-border/70 bg-muted/35 px-3 py-2 vortex-glass-card">
            <CardTitle>{salesTitle}</CardTitle>
            <CardDescription>{salesDescription}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="min-w-0">
          <ChartContainer
            config={localizedSalesConfig}
            className="h-[260px] w-full"
          >
            <AreaChart
              accessibilityLayer
              data={salesData}
              margin={{ left: 8, right: 8, top: 8 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={20}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={48}
                tickFormatter={(value: number) =>
                  `${Math.round(value / 1000)}k`
                }
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent />}
              />
              <Area
                dataKey="revenue"
                type="monotone"
                fill="var(--color-revenue)"
                fillOpacity={0.15}
                stroke="var(--color-revenue)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <div className="w-full min-h-[76px] flex flex-col justify-center rounded-xl border border-border/70 bg-muted/35 px-3 py-2 vortex-glass-card">
            <CardTitle>{ordersTitle}</CardTitle>
            <CardDescription>{ordersDescription}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="min-w-0">
          <ChartContainer
            config={localizedOrdersConfig}
            className="h-[260px] w-full"
          >
            <BarChart
              accessibilityLayer
              data={ordersData}
              layout="vertical"
              margin={{ left: 8, right: 16, top: 8, bottom: 8 }}
            >
              <CartesianGrid horizontal={false} />
              <XAxis type="number" hide />
              <YAxis
                dataKey="status"
                type="category"
                tick={false}
                tickLine={false}
                axisLine={false}
                width={0}
              />
              <ChartTooltip
                trigger="click"
                cursor={false}
                labelFormatter={(value) => String(value)}
                content={<ChartTooltipContent />}
              />
              <Bar
                dataKey="count"
                fill="var(--color-count)"
                radius={4}
                barSize={28}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
