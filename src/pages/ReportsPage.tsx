import { useState } from "react";

import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { DataTable, Column } from "@/components/DataTable";
import Loader from "@/components/Loader";

import { Package } from "lucide-react";

import { useInventoryReport } from "@/hooks/reports/useInventoryReport";

export default function ReportsPage() {
  // Current values in the inputs
  const [filters, setFilters] = useState({
    from_date: "",
    to_date: "",
  });

  // Values actually sent to the API
  const [appliedFilters, setAppliedFilters] = useState({
    from_date: "",
    to_date: "",
  });

  const { data: inventory, loading: invLoading } = useInventoryReport({
    low_stock_only: false,
    ...appliedFilters,
  });

  // =============================
  // TABLE COLUMNS
  // =============================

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
  // DATA
  // =============================

  const inventoryData = inventory?.data || [];

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Reports"
        description="Business insights and analytics"
      />

      {/* FILTERS */}
      <div className="flex gap-3 flex-wrap items-end">
        <div>
          <label className="block text-sm mb-1">From Date</label>
          <input
            type="date"
            className="border rounded-md px-3 py-2 text-sm"
            value={filters.from_date}
            onChange={(e) =>
              setFilters({
                ...filters,
                from_date: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="block text-sm mb-1">To Date</label>
          <input
            type="date"
            className="border rounded-md px-3 py-2 text-sm"
            value={filters.to_date}
            onChange={(e) =>
              setFilters({
                ...filters,
                to_date: e.target.value,
              })
            }
          />
        </div>

        <button
          onClick={handleApplyFilters}
          className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm"
        >
          Apply Filters
        </button>
      </div>

      {/* REPORT CONTENT */}
      {invLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader />
        </div>
      ) : (
        <>
          {/* STAT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard
              title="Stock Items"
              value={inventory?.total_items || 0}
              icon={Package}
            />
          </div>

          {/* INVENTORY TABLE */}
          <div>
            <h2 className="text-sm font-medium text-muted-foreground mb-3">
              Inventory Report
            </h2>

            <DataTable
              data={inventoryData}
              columns={inventoryCols}
            />
          </div>
        </>
      )}
    </div>
  );
}