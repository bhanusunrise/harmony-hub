import { useState } from "react";

import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { DataTable, Column } from "@/components/DataTable";
import Loader from "@/components/Loader";
import { Checkbox } from "@/components/ui/checkbox";

import { Package } from "lucide-react";

import { useInventoryReport } from "@/hooks/reports/useInventoryReport";

export default function ReportsPage() {
  const [lowStockOnly, setLowStockOnly] = useState(false);

  const { data: inventory, loading: invLoading } = useInventoryReport({
    low_stock_only: lowStockOnly,
  });

  // =============================
  // TABLE COLUMNS
  // =============================

  const inventoryCols: Column<any>[] = [
    {
      key: "item_name",
      header: "Item",
      render: (i) => i.items?.name ?? "-",
    },
    {
      key: "item_id",
      header: "Item ID",
    },
    {
      key: "location_name",
      header: "Location",
      render: (i) => i.locations?.name ?? "-",
    },
    {
      key: "location_id",
      header: "Location ID",
    },
    {
      key: "quantity",
      header: "Stock",
      render: (i) =>
        typeof i.quantity === "number"
          ? i.quantity.toLocaleString()
          : i.quantity,
    },
    {
      key: "min_stock",
      header: "Min Stock",
      render: (i) =>
        typeof i.min_stock === "number"
          ? i.min_stock.toLocaleString()
          : "-",
    },
    {
      key: "status",
      header: "Status",
      render: (i) => {
        const qty = Number(i.quantity ?? 0);
        const min = Number(i.min_stock ?? 0);

        if (qty <= 0) {
          return (
            <span className="text-red-600 font-medium">
              Out of Stock
            </span>
          );
        }

        if (qty <= min) {
          return (
            <span className="text-yellow-600 font-medium">
              Low Stock
            </span>
          );
        }

        return (
          <span className="text-green-600 font-medium">
            In Stock
          </span>
        );
      },
    },
    {
      key: "created_at",
      header: "Created At",
      render: (i) =>
        i.created_at
          ? new Date(i.created_at).toLocaleString()
          : "-",
    },
  ];

  // =============================
  // DATA
  // =============================

  const inventoryData = inventory?.data || [];

  console.log("Inventory response:", inventory);
  console.log("Inventory data:", inventory?.data);
  console.log("Inventory data length:", inventory?.data?.length);

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Reports"
        description="Business insights and analytics"
      />

      {/* FILTERS */}
      <div className="flex items-center gap-3">
        <Checkbox
          id="low-stock-only"
          checked={lowStockOnly}
          onCheckedChange={(checked) =>
            setLowStockOnly(checked === true)
          }
        />

        <label
          htmlFor="low-stock-only"
          className="text-sm font-medium cursor-pointer"
        >
          Low Stock Only
        </label>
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