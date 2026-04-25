import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";

import {
  ShoppingCart,
  Package,
  DollarSign,
  AlertTriangle,
  RotateCcw,
  Users,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useDashboard } from "@/hooks/dashboard/useDashboard";
import { link } from "fs";
import Loader from "@/components/Loader";

export default function DashboardPage() {
  const { data, loading, error } = useDashboard({
    limit: 5,
  });

  // 🔹 LOADING STATE
  if (loading) {
    return(
      <>
        <div className="space-y-6 max-w-7xl">
          <PageHeader
            title="Dashboard"
            description="Overview of your hardware operations"
          />
        </div>
        <div className="flex items-center justify-center w-full h-screen"><Loader /></div>
    </>
    )
  }

  // 🔹 ERROR STATE
  if (error || !data) {
    return <div className="p-6 text-red-500">{error || "Failed to load"}</div>;
  }

  // 🔥 TRANSFORM: Chart Data (Most Sold Items)
  const chartData =
    data.most_sold_items?.map((item) => ({
      name: item.name,
      sold: item.sold,
    })) || [];

  // 🔥 TRANSFORM: Recent Orders (from supplier_orders not available → using bills)
  const recentOrders =
    data.recent_bills?.map((bill) => ({
      id: bill.id,
      supplier: bill.customer_name || "Walk-in",
      items: bill.sale_items?.length || 0,
      total: bill.final_amount,
      status: "completed", // fallback (you can improve later)
    })) || [];

  // 🔹 TABLE COLUMNS
  const recentOrderCols: Column<any>[] = [
    {
      key: "id",
      header: "Order ID",
      render: (o) => (
        <span className="font-medium text-foreground">{o.id}</span>
      ),
    },
    { key: "supplier", header: "Customer" },
    { key: "items", header: "Items", className: "text-right" },
    {
      key: "total",
      header: "Total",
      className: "text-right",
      render: (o) => (
        <span className="tabular-nums">
          Rs. {o.total.toLocaleString()}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (o) => <StatusBadge status={o.status} />,
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Dashboard"
        description="Overview of your hardware operations"
      />

      {/* 🔥 STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
        <StatCard
          title="Total Orders"
          value={data.total_orders}
          icon={ShoppingCart}
        />

        <StatCard
          title="Supplier Returns"
          value={data.total_supplier_returns}
          icon={RotateCcw}
        />

        <StatCard
          title="Bill Returns"
          value={data.total_bill_returns}
          icon={AlertTriangle}
        />

        <StatCard
          title="Total Income"
          value={`Rs. ${data.total_income.toLocaleString()}`}
          icon={DollarSign}
        />

        <StatCard
          title="Total Expenses"
          value={`Rs. ${data.total_expenses.toLocaleString()}`}
          icon={Package}
        />

        <StatCard
          title="Active Accounts"
          value={data.total_active_accounts}
          icon={Users}
        />
      </div>

      {/* 🔥 CHART + ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* 📊 MOST SOLD ITEMS */}
        <div className="lg:col-span-3 rounded-lg border bg-card p-5 shadow-card animate-reveal-up">
          <h2 className="text-sm font-medium text-muted-foreground mb-4">
            Most Sold Items
          </h2>

          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} barSize={32}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sold" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ⚡ QUICK Links */}
        <div className="lg:col-span-2 rounded-lg border bg-card p-5 shadow-card animate-reveal-up">
          <h2 className="text-sm font-medium text-muted-foreground mb-4">
            Quick Links
          </h2>

          <div className="space-y-2.5">
            {[
              {
                label: "Orders List",
                desc: "View orders page",
                icon: ShoppingCart,
                link: "/orders",
              },
              {
                label: "Inventory",
                desc: "View inventory page",
                icon: Package,
                link: "/inventory",
              },
              {
                label: "POS",
                desc: "Bill a customer",
                icon: DollarSign,
                link: "/billing",
              },
              {
                label: "Process Return",
                desc: "Handle a return",
                icon: RotateCcw,
                link: "/returns",
              },
            ].map((action) => (
              <a href={action.link} target="_blank" rel="noopener noreferrer">
              <button
                key={action.label}
                className="w-full flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-150 hover:shadow-card-hover hover:border-primary/20 active:scale-[0.98]"
              >
                <div className="rounded-md bg-muted p-2">
                  <action.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {action.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {action.desc}
                  </p>
                </div>
              </button>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 🔥 RECENT BILLS TABLE */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">
          Recent Bills
        </h2>

        <DataTable
          data={recentOrders}
          columns={recentOrderCols}
        />
      </div>
    </div>
  );
}