"use client";
import dynamic from "next/dynamic";

type Stat = { title: string; value: string; percentage: number; color: string };
type ChartProps = {
  salesTitle: string; salesDescription: string; ordersTitle: string;
  ordersDescription: string; revenueLabel: string; ordersLabel: string;
  pendingLabel: string; processingLabel: string; completedLabel: string;
  cancelledLabel: string; months: string[];
};

export const LazyStatsDonut = dynamic<{ stats: Stat[] }>(
  () => import("./stats-donut").then(m => m.StatsDonut),
  { ssr: false, loading: () => <div className="mx-auto h-[250px] w-full max-w-[250px]" /> }
);

export const LazyDashboardCharts = dynamic<ChartProps>(
  () => import("./dashboard-charts").then(m => m.DashboardCharts),
  { ssr: false, loading: () => <div className="grid gap-4 xl:grid-cols-2"><div className="h-[370px] rounded-xl border bg-card" /><div className="h-[370px] rounded-xl border bg-card" /></div> }
);
