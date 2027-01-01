import { getTranslations } from "next-intl/server";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { LazyDashboardCharts as DashboardCharts, LazyStatsDonut as StatsDonut } from "./_components/dashboard-visuals";

export default async function DashboardPage() {
  const t = await getTranslations("Dashboard");

  const stats = [
    {
      title: t("totalSales"),
      value: "EGP 128,450",
      percentage: 45,
      color: "#2A7EFE",
    },
    {
      title: t("totalOrders"),
      value: "326",
      percentage: 30,
      color: "#A684FF",
    },
    {
      title: t("activeSellers"),
      value: "48",
      percentage: 15,
      color: "#FFB900",
    },
    {
      title: t("totalBuyers"),
      value: "1,284",
      percentage: 10,
      color: "#C9D5E1",
    },
  ];

  return (
    <section className="flex flex-col gap-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight">
          {t("welcome")}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t("description")}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold tracking-tight">
              {t("statsTitle")}
            </h3>
            <p className="text-sm text-muted-foreground">
              {t("statsDescription")}
            </p>
          </div>

          <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {t("demoData")}
          </span>
        </div>

        <Card className="w-full">
          <CardContent className="grid items-center gap-8 p-6 lg:grid-cols-[minmax(240px,0.9fr)_1.1fr]">
            <StatsDonut stats={stats} />

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="flex min-w-0 flex-col gap-3 rounded-xl border border-border/70 bg-muted/35 p-4 vortex-glass-card"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="size-3 shrink-0 rounded-full"
                      style={{ backgroundColor: stat.color }}
                    />
                    <span className="truncate text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </span>
                  </div>

                  <div className="text-2xl font-bold tracking-tight">
                    {stat.value}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">
                      {t("demoData")}
                    </span>
                    <span className="text-sm font-semibold tabular-nums">
                      {stat.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <DashboardCharts
        salesTitle={t("salesOverview")}
        salesDescription={t("salesDescription")}
        ordersTitle={t("ordersOverview")}
        ordersDescription={t("ordersDescription")}
        revenueLabel={t("revenueLabel")}
        ordersLabel={t("ordersLabel")}
        pendingLabel={t("pending")}
        processingLabel={t("processing")}
        completedLabel={t("completed")}
        cancelledLabel={t("cancelled")}
        months={t.raw("months") as string[]}
      />
    </section>
  );
}
