import { DashboardProvider } from "@/context/DashboardContext";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { BalanceTrendChart } from "@/components/dashboard/BalanceTrendChart";
import { SpendingBreakdownChart } from "@/components/dashboard/SpendingBreakdownChart";
import { TransactionsTable } from "@/components/dashboard/TransactionsTable";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";

const Index = () => {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <DashboardHeader />
          <div className="space-y-5">
            <SummaryCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <BalanceTrendChart />
              <SpendingBreakdownChart />
            </div>
            <InsightsPanel />
            <TransactionsTable />
          </div>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default Index;
