# Finance Dashboard

A modern, high-performance finance tracking dashboard built with React, TypeScript, and TanStack Query. This application provides users with an intuitive interface to monitor their financial health, visualize trends, and manage transactions with advanced filtering and export capabilities.

## 🚀 Features

### 🌓 Dark Mode
- Full theme support with a persistent toggle.
- Automatically saves user preference to local storage.
- Seamlessly integrates with all UI components using Tailwind CSS.

### 💾 Data Persistence & Mock API
- **Local Storage Integration**: All transaction data persists across page reloads.
- **Simulated API Layer**: Uses a dedicated API abstraction (`src/lib/api.ts`) to simulate network latency, providing a realistic production-like experience.
- **TanStack Query**: Leverages `@tanstack/react-query` for state management, automatic cache invalidation, and robust error handling.

### 📊 Visualization & Insights
- **Interactive Charts**: Responsive `Balance Trend` and `Spending Breakdown` charts powered by Recharts.
- **Smart Insights**: Real-time analysis of spending habits, monthly comparisons, and savings rates.
- **Animations**: Smooth transitions and entry animations for all dashboard elements.

### 🔍 Advanced Filtering & Sorting
- **Date Range Filtering**: Filter transactions between specific "From" and "To" dates.
- **Multi-Criteria Search**: Search by description, transaction type, or specific categories.
- **Clear Filters**: Quickly reset all views with a single click.

### 📤 Export Functionality
- Download transaction data in **CSV** or **JSON** formats.
- Exports reflect the currently filtered data set for precise reporting.

### 🛡️ Role-Based Access Control (RBAC)
- **Admin**: Full permissions to view, add, and delete transactions.
- **Viewer**: Read-only access to dashboard insights and transaction history.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide Icons
- **UI Components**: Shadcn UI (Radix UI)
- **Data Management**: TanStack Query (React Query)
- **Charts**: Recharts
- **Forms**: React Hook Form, Zod
- **Animations**: Framer Motion (via tailwindcss-animate)

---

## 📝 Evaluation Criteria - Implementation Details

### 1. Design and Creativity
The dashboard utilizes a clean, card-based layout with a clear visual hierarchy. We used a "Dashboard-first" approach, ensuring the most critical data (Balance, Income, Expenses) is immediately visible at the top.

### 2. Responsiveness
Fully responsive design using Tailwind's utility-first classes. The layout adapts from a single-column mobile view to a multi-column desktop experience without losing functionality.

### 3. Functionality
Implemented core CRUD operations (Add/Delete/View) with a robust RBAC system that dynamically hides or disables administrative actions for "Viewer" users.

### 4. User Experience
- **Skeletons**: Implemented `Skeleton` loaders for every major component to prevent layout shifts during data fetching.
- **Feedback**: Integrated `Sonner` toast notifications for success/error states on every transaction update.
- **Intuitive UI**: Added a "Clear Filters" button that only appears when filters are active, reducing UI clutter.

### 5. Technical Quality
- **Modularity**: Highly decoupled component structure (e.g., separating the API layer from the UI components).
- **TypeScript**: Strict typing across the entire codebase to ensure scalability and reduce runtime errors.
- **Scalability**: The use of React Query and a centralized `DashboardContext` makes the application easy to scale with real backend integration.

### 6. State Management Approach
Utilizes a hybrid approach:
- **Server State**: Managed by `TanStack Query` for caching, loading states, and mutations.
- **Client State**: Managed via `React Context` for UI-specific preferences (Theme, RBAC, Filters).

### 7. Attention to Detail
- **Input Validation**: Added input validation in the "Add Transaction" dialog.
- **Data Integrity**: Used ISO strings for dates to ensure consistent sorting and filtering.
- **Visual Polish**: Added hover states, consistent border radii, and accessibility-compliant color contrasts.

---

## 🏗️ Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd finance-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```
