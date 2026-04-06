export type TransactionType = "income" | "expense";
export type Category =
  | "Salary"
  | "Freelance"
  | "Investments"
  | "Food & Dining"
  | "Shopping"
  | "Transportation"
  | "Utilities"
  | "Entertainment"
  | "Healthcare"
  | "Education"
  | "Rent"
  | "Travel";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

export type Role = "admin" | "viewer";

const categories: { income: Category[]; expense: Category[] } = {
  income: ["Salary", "Freelance", "Investments"],
  expense: [
    "Food & Dining",
    "Shopping",
    "Transportation",
    "Utilities",
    "Entertainment",
    "Healthcare",
    "Education",
    "Rent",
    "Travel",
  ],
};

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateId() {
  return Math.random().toString(36).substring(2, 10);
}

function generateTransactions(): Transaction[] {
  const txns: Transaction[] = [];
  const now = new Date(2026, 3, 6);

  // Generate 6 months of data
  for (let m = 5; m >= 0; m--) {
    const month = new Date(now.getFullYear(), now.getMonth() - m, 1);

    // 1-2 income transactions per month
    const incomeCount = rand(1, 2);
    for (let i = 0; i < incomeCount; i++) {
      const cat = categories.income[rand(0, categories.income.length - 1)];
      const day = rand(1, 28);
      const amount = cat === "Salary" ? rand(4500, 6500) : cat === "Freelance" ? rand(800, 2500) : rand(200, 1500);
      txns.push({
        id: generateId(),
        date: new Date(month.getFullYear(), month.getMonth(), day).toISOString().split("T")[0],
        description: cat === "Salary" ? "Monthly Salary" : cat === "Freelance" ? "Client Project Payment" : "Stock Dividends",
        amount,
        category: cat,
        type: "income",
      });
    }

    // 8-15 expense transactions per month
    const expenseCount = rand(8, 15);
    for (let i = 0; i < expenseCount; i++) {
      const cat = categories.expense[rand(0, categories.expense.length - 1)];
      const day = rand(1, 28);
      const descriptions: Record<string, string[]> = {
        "Food & Dining": ["Grocery Store", "Restaurant Dinner", "Coffee Shop", "Food Delivery"],
        Shopping: ["Amazon Purchase", "Clothing Store", "Electronics", "Home Goods"],
        Transportation: ["Uber Ride", "Gas Station", "Metro Pass", "Car Service"],
        Utilities: ["Electric Bill", "Water Bill", "Internet Bill", "Phone Bill"],
        Entertainment: ["Netflix", "Movie Tickets", "Concert Tickets", "Game Purchase"],
        Healthcare: ["Pharmacy", "Doctor Visit", "Dental Checkup", "Lab Tests"],
        Education: ["Online Course", "Books", "Workshop Fee", "Certification"],
        Rent: ["Monthly Rent", "Parking Space"],
        Travel: ["Flight Tickets", "Hotel Booking", "Car Rental", "Travel Insurance"],
      };
      const descs = descriptions[cat] || ["Miscellaneous"];
      const desc = descs[rand(0, descs.length - 1)];
      const amount = cat === "Rent" ? rand(1200, 1800) : cat === "Travel" ? rand(200, 1200) : rand(10, 350);
      txns.push({
        id: generateId(),
        date: new Date(month.getFullYear(), month.getMonth(), day).toISOString().split("T")[0],
        description: desc,
        amount,
        category: cat,
        type: "expense",
      });
    }
  }

  return txns.sort((a, b) => b.date.localeCompare(a.date));
}

// Generate once and freeze
export const initialTransactions: Transaction[] = generateTransactions();

export const categoryColors: Record<string, string> = {
  Salary: "hsl(160, 84%, 39%)",
  Freelance: "hsl(200, 80%, 50%)",
  Investments: "hsl(280, 65%, 60%)",
  "Food & Dining": "hsl(38, 92%, 50%)",
  Shopping: "hsl(340, 75%, 55%)",
  Transportation: "hsl(200, 80%, 50%)",
  Utilities: "hsl(220, 60%, 55%)",
  Entertainment: "hsl(280, 65%, 60%)",
  Healthcare: "hsl(0, 72%, 51%)",
  Education: "hsl(160, 60%, 45%)",
  Rent: "hsl(30, 70%, 50%)",
  Travel: "hsl(190, 70%, 50%)",
};
