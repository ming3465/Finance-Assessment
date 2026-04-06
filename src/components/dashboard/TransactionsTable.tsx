import { useDashboard } from "@/context/DashboardContext";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Plus, Search, Trash2, Download, FileJson, FileSpreadsheet, X } from "lucide-react";
import { useState } from "react";
import { AddTransactionDialog } from "./AddTransactionDialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function TransactionsTable() {
  const { filteredTransactions, filters, setFilters, role, deleteTransaction, transactions, isLoading } = useDashboard();
  const [showAdd, setShowAdd] = useState(false);

  const toggleSort = () => {
    if (filters.sortBy === "date") {
      setFilters({ sortOrder: filters.sortOrder === "desc" ? "asc" : "desc" });
    } else {
      setFilters({ sortBy: "date", sortOrder: "desc" });
    }
  };

  const exportCSV = () => {
    const header = "Date,Description,Category,Type,Amount\n";
    const rows = filteredTransactions
      .map((t) => `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(filteredTransactions, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      type: "all",
      category: "all",
      startDate: null,
      endDate: null,
    });
  };

  const hasFilters = filters.search || filters.type !== "all" || filters.category !== "all" || filters.startDate || filters.endDate;

  const categories = Array.from(new Set(transactions.map((t) => t.category))).sort();

  return (
    <div className="rounded-lg border bg-card animate-fade-in" style={{ animationDelay: "350ms" }}>
      <div className="p-5 border-b">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-card-foreground">Transactions</h3>
            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="h-7 px-2 text-xs text-muted-foreground">
                <X className="h-3 w-3 mr-1" />
                Clear
              </Button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="text-xs">
                  <Download className="h-3.5 w-3.5 mr-1" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={exportCSV}>
                  <FileSpreadsheet className="h-3.5 w-3.5 mr-2" />
                  CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportJSON}>
                  <FileJson className="h-3.5 w-3.5 mr-2" />
                  JSON
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            {role === "admin" && (
              <Button size="sm" onClick={() => setShowAdd(true)} className="text-xs">
                <Plus className="h-3.5 w-3.5 mr-1" />
                Add
              </Button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          <div className="relative col-span-1 md:col-span-2 lg:col-span-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              className="pl-8 h-9 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <Select value={filters.type} onValueChange={(v) => setFilters({ type: v as any })}>
              <SelectTrigger className="flex-1 h-9 text-sm">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filters.category} onValueChange={(v) => setFilters({ category: v as any })}>
              <SelectTrigger className="flex-1 h-9 text-sm">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2 col-span-1 md:col-span-2">
            <div className="flex-1 flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold text-muted-foreground shrink-0">From</span>
              <Input
                type="date"
                value={filters.startDate || ""}
                onChange={(e) => setFilters({ startDate: e.target.value || null })}
                className="h-9 text-sm"
              />
            </div>
            <div className="flex-1 flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold text-muted-foreground shrink-0">To</span>
              <Input
                type="date"
                value={filters.endDate || ""}
                onChange={(e) => setFilters({ endDate: e.target.value || null })}
                className="h-9 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left p-3 font-medium text-muted-foreground">
                <button onClick={toggleSort} className="flex items-center gap-1 hover:text-foreground transition-colors">
                  Date <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="text-left p-3 font-medium text-muted-foreground">Description</th>
              <th className="text-left p-3 font-medium text-muted-foreground hidden md:table-cell">Category</th>
              <th className="text-right p-3 font-medium text-muted-foreground">Amount</th>
              {role === "admin" && <th className="p-3 w-10" />}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="p-3"><Skeleton className="h-4 w-20" /></td>
                  <td className="p-3"><Skeleton className="h-4 w-32" /></td>
                  <td className="p-3 hidden md:table-cell"><Skeleton className="h-4 w-24" /></td>
                  <td className="p-3"><Skeleton className="h-4 w-16 ml-auto" /></td>
                  {role === "admin" && <td className="p-3"><Skeleton className="h-4 w-4" /></td>}
                </tr>
              ))
            ) : filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={role === "admin" ? 5 : 4} className="text-center p-8 text-muted-foreground">
                  No transactions found
                </td>
              </tr>
            ) : (
              filteredTransactions.slice(0, 50).map((t) => (
                <tr key={t.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td className="p-3">
                    <div className="font-medium text-card-foreground">{t.description}</div>
                    <span className="text-xs text-muted-foreground md:hidden">{t.category}</span>
                  </td>
                  <td className="p-3 hidden md:table-cell">
                    <Badge variant="secondary" className="text-xs font-normal">
                      {t.category}
                    </Badge>
                  </td>
                  <td className={`p-3 text-right font-mono font-medium ${t.type === "income" ? "text-success" : "text-destructive"}`}>
                    {t.type === "income" ? "+" : "-"}${t.amount.toLocaleString()}
                  </td>
                  {role === "admin" && (
                    <td className="p-3">
                      <button
                        onClick={() => deleteTransaction(t.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!isLoading && filteredTransactions.length > 50 && (
        <div className="p-3 text-center text-xs text-muted-foreground border-t">
          Showing 50 of {filteredTransactions.length} transactions
        </div>
      )}

      <AddTransactionDialog open={showAdd} onOpenChange={setShowAdd} />
    </div>
  );
}
