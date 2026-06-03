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

            <pre>
  {JSON.stringify(inventoryData, null, 2)}
</pre>

            {/*
            <DataTable
              data={inventoryData}
              columns={inventoryCols}
            />*/}
          </div>
        </>
      )}
    </div>
  );
}