import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { AppLayout } from "@/components/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import BillingPage from "./pages/BillingPage";
import UsersPage from "./pages/UsersPage";
import UnitsPage from "./pages/UnitsPage";
import ItemsPage from "./pages/ItemsPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ProfilePage from "./pages/ProfilePage";
import WarehousesPage from "./pages/WarehousesPage";
import NotFound from "./pages/NotFound";
import SuppliersPage from "./pages/SuppliersPage";
import SupplierOrdersPage from "./pages/SupplierOrdersPage";
import InventoryPage from "./pages/InventoryPage";
import StocksBatchesPage from "./pages/StocksBatchesPage";
import ReturnsPage from "./pages/ReturnsPage";
import SupplierReturnsPage from "./pages/SupplierReturnsPage";
import AccountsPage from "./pages/AccountsPage";
import TransactionsPage from "./pages/TransactionsPage";
import ReportsPage from "./pages/ReportsPage";
import Loader from "@/components/Loader";

const queryClient = new QueryClient();

// 🔐 ROLE GUARD (INLINE)
function RoleRoute({
  children,
  allowedRoles,
}: {
  children: JSX.Element;
  allowedRoles: string[];
}) {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

// 🔐 PROTECTED ROUTES
function ProtectedRoutes() {
  const { isAuthenticated, loading } = useAuth();

  // 🔄 WAIT FOR AUTH CHECK
  if (loading) {
    return(
      <div className="flex items-center justify-center w-full h-screen"><Loader /></div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />

        <Route path="/orders" element={<SupplierOrdersPage />} />

        <Route path="/inventory" element={<InventoryPage />} />

        <Route path="/stocks" element={<StocksBatchesPage />} />

        <Route path="/warehouses" element={<WarehousesPage />} />

        <Route path="/units" element={<UnitsPage />} />

        <Route path="/items" element={<ItemsPage />} />

        <Route path="/cart" element={<CartPage />} />

        <Route path="/billing" element={<BillingPage />} />

        <Route path="/returns" element={<ReturnsPage />} />

        <Route path="/suppliers" element={<SuppliersPage />} />

        <Route path="/supplier_returns" element={<SupplierReturnsPage />} />

        <Route path="/accounts" element={<AccountsPage />} />

        <Route path="/transactions" element={<TransactionsPage />} />

        <Route path="/reports" element={<ReportsPage />} />

        {/* 🔥 ADMIN ONLY */}
        <Route
          path="/users"
          element={
            <RoleRoute allowedRoles={["admin"]}>
              <UsersPage />
            </RoleRoute>
          }
        />

        <Route path="/profile" element={<ProfilePage />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AppLayout>
  );
}

// 🔐 MAIN APP
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/*" element={<ProtectedRoutes />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;