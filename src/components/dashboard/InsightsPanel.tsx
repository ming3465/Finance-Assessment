import { useDashboard } from "@/context/DashboardContext";
import { useMemo } from "react";
import { TrendingUp, TrendingDown, AlertCircle, BarChart3 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function InsightsPanel() {
  const { transactions, isLoading } = useDashboard();

  const insights = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const incomes = transactions.filter((t) => t.type === "income");

    // Highest spending category
    const catSpend = new Map<string, number>();
    expenses.forEach((t) => catSpend.set(t.category, (catSpend.get(t.category) || 0) + t.amount));
    const topCat = Array.from(catSpend.entries()).sort((a, b) => b[1] - a[1])[0];

    // Monthly comparison
    const months = new Map<string, { income: number; expense: number }>();
    transactions.forEach((t) => {
      const key = t.date.substring(0, 7);
      const e = months.get(key) || { income: 0, expense: 0 };
      if (t.type === "income") e.income += t.amount;
      else e.expense += t.amount;
      months.set(key, e);
    });
    const sorted = Array.from(months.entries()).sort((a, b) => b[0].localeCompare(a[0]));
    const thisMonth = sorted[0];
    const lastMonth = sorted[1];

    let expenseChange: number | null = null;
    if (thisMonth && lastMonth && lastMonth[1].expense > 0) {
      expenseChange = ((thisMonth[1].expense - lastMonth[1].expense) / lastMonth[1].expense) * 100;
    }

    // Avg transaction
    const avgExpense = expenses.length > 0 ? expenses.reduce((s, t) => s + t.amount, 0) / expenses.length : 0;

    // Savings rate
    const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);
    const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

    return { topCat, expenseChange, avgExpense, savingsRate, thisMonth, lastMonth };
  }, [transactions]);

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-card p-5">
        <Skeleton className="h-5 w-32 mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
              <Skeleton className="h-10 w-10 rounded-md" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const cards = [
    {
      icon: AlertCircle,
      title: "Top Spending",
      value: insights.topCat ? insights.topCat[0] : "N/A",
      subtitle: insights.topCat ? `$${insights.topCat[1].toLocaleString()} total` : "",
    },
    {
      icon: insights.expenseChange !== null && insights.expenseChange < 0 ? TrendingDown : TrendingUp,
      title: "Monthly Expenses",
      value: insights.expenseChange !== null ? `${insights.expenseChange > 0 ? "+" : ""}${insights.expenseChange.toFixed(1)}%` : "N/A",
      subtitle: "vs last month",
    },
    {
      icon: BarChart3,
      title: "Avg. Expense",
      value: `$${insights.avgExpense.toFixed(0)}`,
      subtitle: "per transaction",
    },
    {
      icon: TrendingUp,
      title: "Savings Rate",
      value: `${insights.savingsRate.toFixed(1)}%`,
      subtitle: "of total income",
    },
  ];

  return (
    <div className="rounded-lg border bg-card p-5 animate-fade-in" style={{ animationDelay: "420ms" }}>
      <h3 className="text-sm font-semibold text-card-foreground mb-4">Insights</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => (
          <div key={card.title} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
            <div className="rounded-md bg-background p-2">
              <card.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{card.title}</p>
              <p className="text-lg font-bold text-card-foreground">{card.value}</p>
              <p className="text-xs text-muted-foreground">{card.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
