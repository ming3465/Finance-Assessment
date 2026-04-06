import { useDashboard } from "@/context/DashboardContext";
import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { categoryColors } from "@/data/mockData";
import { Skeleton } from "@/components/ui/skeleton";

export function SpendingBreakdownChart() {
  const { transactions, isLoading } = useDashboard();

  const data = useMemo(() => {
    const catMap = new Map<string, number>();
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        catMap.set(t.category, (catMap.get(t.category) || 0) + t.amount);
      });
    return Array.from(catMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const total = data.reduce((s, d) => s + d.value, 0);

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-card p-5">
        <Skeleton className="h-5 w-32 mb-4" />
        <div className="flex flex-col lg:flex-row items-center gap-4">
          <Skeleton className="h-[220px] w-[220px] rounded-full" />
          <div className="flex-1 space-y-2 w-full">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-3 w-3 rounded-full" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-4 w-12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card p-5 animate-fade-in" style={{ animationDelay: "280ms" }}>
      <h3 className="text-sm font-semibold text-card-foreground mb-4">Spending Breakdown</h3>
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-[250px] text-muted-foreground text-sm">No expenses yet</div>
      ) : (
        <div className="flex flex-col lg:flex-row items-center gap-4">
          <ResponsiveContainer width="100%" height={220} className="max-w-[220px]">
            <PieChart>
              <Pie 
                data={data} 
                cx="50%" 
                cy="50%" 
                innerRadius={55} 
                outerRadius={85} 
                paddingAngle={2} 
                dataKey="value"
                animationBegin={0}
                animationDuration={1200}
                animationEasing="ease-out"
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={categoryColors[entry.name] || "hsl(220, 10%, 46%)"} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, undefined]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 space-y-2 w-full">
            {data.slice(0, 5).map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: categoryColors[item.name] }}
                />
                <span className="text-card-foreground flex-1 truncate">{item.name}</span>
                <span className="text-muted-foreground font-mono text-xs">
                  {((item.value / total) * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
