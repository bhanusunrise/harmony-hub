import { useState } from "react";

import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { DataTable, Column } from "@/components/DataTable";

import {
  DollarSign,
  Package,
  TrendingUp,
} from "lucide-react";

import { useSalesReport } from "@/hooks/reports/useSalesReport";
import { useInventoryReport } from "@/hooks/reports/useInventoryReport";
import { useFinancialReport } from "@/hooks/reports/useFinancialReport";
import Loader from "@/components/Loader";

export default function ReportsPage() {
  // 🔹 FILTER STATE
  const [filters, setFilters] = useState({
    from_date: "",
    to_date: "",
  });

  // 🔹 HOOKS
  const { data: sales, loading: salesLoading } = useSalesReport(filters);
  const { data: inventory, loading: invLoading } = useInventoryReport({
    low_stock_only: false,
  });
  const { data: financial, loading: finLoading } =
    useFinancialReport(filters);

  const loading = salesLoading || invLoading || finLoading;

  if (loading) {
    return (
      <>
        <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Reports"
        description="Business insights and analytics"
      />
      </div>
      <div className="flex items-center justify-center w-full h-screen"><Loader /></div>
      </>
    )
  }

  // =============================
  // 📊 TABLE COLUMNS
  // =============================

  const salesCols: Column<any>[] = [
    { key: "id", header: "Sale ID" },
    {
      key: "created_at",
      header: "Date",
    },
    {
      key: "final_amount",
      header: "Amount",
      className: "text-right",
      render: (s) => `Rs. ${s.final_amount.toLocaleString()}`,
    },
  ];

  const inventoryCols: Column<any>[] = [
    {
      key: "items",
      header: "Item",
      render: (i) => i.items?.name,
    },
    {
      key: "quantity",
      header: "Stock",
      className: "text-right",
    },
    {
      key: "min_stock",
      header: "Min",
      className: "text-right",
    },
  ];

  // =============================
  // 🔥 TRANSFORM DATA
  // =============================

  const salesData = sales?.data || [];
  const inventoryData = inventory?.data || [];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Reports"
        description="Business insights and analytics"
      />

      {/* 🔥 FILTERS */}
      <div className="flex gap-3 flex-wrap">
        <input
          type="date"
          className="border rounded-md px-3 py-2 text-sm"
          value={filters.from_date}
          onChange={(e) =>
            setFilters({ ...filters, from_date: e.target.value })
          }
        />
        <input
          type="date"
          className="border rounded-md px-3 py-2 text-sm"
          value={filters.to_date}
          onChange={(e) =>
            setFilters({ ...filters, to_date: e.target.value })
          }
        />
      </div>

      {/* 🔥 STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Total Sales"
          value={`Rs. ${sales?.total_sales?.toLocaleString() || 0}`}
          icon={DollarSign}
        />

        <StatCard
          title="Total Profit"
          value={`Rs. ${sales?.total_profit?.toLocaleString() || 0}`}
          icon={TrendingUp}
        />

        <StatCard
          title="Stock Items"
          value={inventory?.total_items || 0}
          icon={Package}
        />
      </div>

      {/* 🔥 SALES TABLE */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">
          Sales Report
        </h2>

        <DataTable data={salesData} columns={salesCols} />
      </div>

      {/* 🔥 INVENTORY TABLE */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">
          Inventory Report
        </h2>

        <DataTable data={inventoryData} columns={inventoryCols} />
      </div>

      {/* 🔥 FINANCIAL SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Income"
          value={`Rs. ${financial?.total_income?.toLocaleString() || 0}`}
          icon={DollarSign}
        />

        <StatCard
          title="Expenses"
          value={`Rs. ${financial?.total_expense?.toLocaleString() || 0}`}
          icon={Package}
        />

        <StatCard
          title="Net Profit"
          value={`Rs. ${financial?.net_profit?.toLocaleString() || 0}`}
          icon={TrendingUp}
        />
      </div>
    </div>
  );
}