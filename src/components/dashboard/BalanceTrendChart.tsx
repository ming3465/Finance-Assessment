import { useDashboard } from "@/context/DashboardContext";
import { useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export function BalanceTrendChart() {
  const { transactions, isLoading } = useDashboard();

  const data = useMemo(() => {
    const monthMap = new Map<string, { income: number; expense: number }>();
    transactions.forEach((t) => {
      const key = t.date.substring(0, 7); // YYYY-MM
      const entry = monthMap.get(key) || { income: 0, expense: 0 };
      if (t.type === "income") entry.income += t.amount;
      else entry.expense += t.amount;
      monthMap.set(key, entry);
    });

    const sorted = Array.from(monthMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    let runningBalance = 0;
    return sorted.map(([month, vals]) => {
      runningBalance += vals.income - vals.expense;
      const label = new Date(month + "-01").toLocaleDateString("en-US", { month: "short", year: "2-digit" });
      return { month: label, income: vals.income, expense: vals.expense, balance: runningBalance };
    });
  }, [transactions]);

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-card p-5">
        <Skeleton className="h-5 w-32 mb-4" />
        <Skeleton className="h-[250px] w-full" />
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card p-5 animate-fade-in" style={{ animationDelay: "200ms" }}>
      <h3 className="text-sm font-semibold text-card-foreground mb-4">Balance Trend</h3>
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-[250px] text-muted-foreground text-sm">No data available</div>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, undefined]}
            />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="hsl(160, 84%, 39%)" 
              fill="url(#balanceGrad)" 
              strokeWidth={2}
              animationBegin={0}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
