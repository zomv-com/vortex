"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "@/lib/theme/theme-provider";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

type Stat = {
  title: string;
  value: string;
  percentage: number;
  color: string;
};

export function StatsDonut({ stats }: { stats: Stat[] }) {
  const pathname = usePathname();
  const { mode, preset } = useTheme();
  const animationKey = `${pathname}-${mode}-${preset}`;
  return (
    <div className="flex justify-center">
      <div className="h-[250px] w-full max-w-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart key={animationKey}>
            <Pie
                isAnimationActive={true}
                animationBegin={0}
                animationDuration={1000}
                data={stats}
              dataKey="percentage"
              nameKey="title"
              cx="50%"
              cy="50%"
              innerRadius={68}
              outerRadius={112}
              paddingAngle={4}
              cornerRadius={12}
              stroke="none"
              labelLine={false}
              label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
                const radius = (innerRadius + outerRadius) / 2;
                const angle = (-(midAngle ?? 0) * Math.PI) / 180;
                const x = cx + radius * Math.cos(angle);
                const y = cy + radius * Math.sin(angle);

                return (
                  <text
                    x={x}
                    y={y}
                    fill={index === 0 ? "#FFFFFF" : "#111111"}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={16}
                    fontWeight={600}
                  >
                    {`${Math.round((percent ?? 0) * 100)}%`}
                  </text>
                );
              }}
            >
              {stats.map((stat) => (
                <Cell key={stat.title} fill={stat.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
