import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";
import { Transaction, Role, TransactionType, Category } from "@/data/mockData";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface Filters {
  search: string;
  type: TransactionType | "all";
  category: Category | "all";
  sortBy: "date" | "amount";
  sortOrder: "asc" | "desc";
  startDate: string | null;
  endDate: string | null;
}

interface DashboardState {
  transactions: Transaction[];
  isLoading: boolean;
  role: Role;
  filters: Filters;
  isDark: boolean;
  setRole: (role: Role) => void;
  setFilters: (filters: Partial<Filters>) => void;
  addTransaction: (txn: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  toggleDark: () => void;
  filteredTransactions: Transaction[];
}

const DashboardContext = createContext<DashboardState | null>(null);

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be within DashboardProvider");
  return ctx;
}

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [role, setRole] = useState<Role>("admin");
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  const [filters, setFiltersState] = useState<Filters>({
    search: "",
    type: "all",
    category: "all",
    sortBy: "date",
    sortOrder: "desc",
    startDate: null,
    endDate: null,
  });

  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ["transactions"],
    queryFn: api.getTransactions,
  });

  const addMutation = useMutation({
    mutationFn: api.addTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      toast.success("Transaction added successfully");
    },
    onError: () => toast.error("Failed to add transaction"),
  });

  const deleteMutation = useMutation({
    mutationFn: api.deleteTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      toast.success("Transaction deleted successfully");
    },
    onError: () => toast.error("Failed to delete transaction"),
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleDark = useCallback(() => setIsDark((d) => !d), []);

  const setFilters = useCallback((partial: Partial<Filters>) => {
    setFiltersState((prev) => ({ ...prev, ...partial }));
  }, []);

  const addTransaction = useCallback((txn: Omit<Transaction, "id">) => {
    addMutation.mutate(txn);
  }, [addMutation]);

  const deleteTransaction = useCallback((id: string) => {
    deleteMutation.mutate(id);
  }, [deleteMutation]);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(s) ||
          t.category.toLowerCase().includes(s)
      );
    }
    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }
    if (filters.category !== "all") {
      result = result.filter((t) => t.category === filters.category);
    }
    if (filters.startDate) {
      result = result.filter((t) => t.date >= filters.startDate!);
    }
    if (filters.endDate) {
      result = result.filter((t) => t.date <= filters.endDate!);
    }

    result.sort((a, b) => {
      const mul = filters.sortOrder === "asc" ? 1 : -1;
      if (filters.sortBy === "date") return mul * a.date.localeCompare(b.date);
      return mul * (a.amount - b.amount);
    });

    return result;
  }, [transactions, filters]);

  const value = useMemo(
    () => ({
      transactions,
      isLoading,
      role,
      filters,
      isDark,
      setRole,
      setFilters,
      addTransaction,
      deleteTransaction,
      toggleDark,
      filteredTransactions,
    }),
    [transactions, isLoading, role, filters, isDark, setFilters, addTransaction, deleteTransaction, toggleDark, filteredTransactions]
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}
