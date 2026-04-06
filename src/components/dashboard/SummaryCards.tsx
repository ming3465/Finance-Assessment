import { useDashboard } from "@/context/DashboardContext";
import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function SummaryCards() {
  const { transactions, isLoading } = useDashboard();

  const { totalIncome, totalExpenses, balance, txCount } = useMemo(() => {
    const inc = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const exp = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { totalIncome: inc, totalExpenses: exp, balance: inc - exp, txCount: transactions.length };
  }, [transactions]);

  const cards = [
    { label: "Total Balance", value: balance, icon: Wallet },
    { label: "Total Income", value: totalIncome, icon: TrendingUp },
    { label: "Total Expenses", value: totalExpenses, icon: TrendingDown },
    { label: "Transactions", value: txCount, icon: DollarSign, isCount: true },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-lg border bg-card p-5">
            <div className="flex items-center justify-between mb-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-8 rounded-md" />
            </div>
            <Skeleton className="h-8 w-32" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div
          key={card.label}
          // Added the missing className here to replace the "..."
          className="rounded-lg border bg-card p-5 animate-in fade-in slide-in-from-bottom-4 fill-mode-both"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">{card.label}</span>
            <div className="rounded-md bg-muted p-2">
              <card.icon className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          <p className="text-2xl font-bold tracking-tight text-card-foreground">
            {card.isCount
              ? card.value.toLocaleString()
              : `$${card.value.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`}
          </p>
        </div>
      ))}
    </div>
  );
}
