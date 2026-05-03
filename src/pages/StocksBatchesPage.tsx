import { useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { Progress } from "@/components/ui/progress";
import { Pagination } from "@/components/Pagination";

import { useStockBatches } from "@/hooks/stock_batches/useStockBatches";
import { useItems } from "@/hooks/items/useItems";
import { useLocations } from "@/hooks/locations/useLocations";

import { StockBatchFormDialog } from "@/components/StockBatchFormDialog";

import type { StockBatch } from "@/api/stock_batches/_types";
import { SearchToolbar } from "@/components/SearchToolBar";

export default function StockBatchesPage() {
  // 🔹 FETCH ALL BATCHES (no filter)
  const { data, count, params, setParams, refetch } = useStockBatches({
  limit: 10,
  offset: 0,
  order_by: "created_at",
  order_dir: "asc",
});

  // 🔹 FETCH RELATED DATA
  const { data: items } = useItems({ limit: 100, offset: 0 });
  const { data: locations } = useLocations();

  // 🔹 MAP IDs → NAMES
  const itemMap = useMemo(
    () => Object.fromEntries(items.map((i) => [i.id, i.name])),
    [items]
  );

  const locationMap = useMemo(
    () => Object.fromEntries(locations.map((l) => [l.id, l.name])),
    [locations]
  );


  // Handle column sorting
const handleSort = (column: string) => {
  setParams((prev) => ({
    ...prev,
    order_by: column,
    order_dir:
      prev.order_by === column && prev.order_dir === "asc"
        ? "desc"
        : "asc",
  }));
};

  // 🔹 TABLE COLUMNS
  const columns: Column<StockBatch>[] = [
    {
      key: "id",
      header: "Batch ID",
      render: (b) => (
        <span className="font-mono text-xs text-muted-foreground">
          {b.id ?? b.batch_id}
        </span>
      ),
      sortable: true,
    },
    {
      key: "item_id",
      header: "Item",
      render: (b) => (
        <span className="font-medium">
          {itemMap[b.item_id] || `#${b.item_id}`}
        </span>
      ),
      sortable: true,

    },
    {
      key: "location_id",
      header: "Location",
      render: (b) => (
        <span>{locationMap[b.location_id] || `#${b.location_id}`}</span>
      ),
      sortable: true,
    },
    {
      key: "quantity_remaining",
      header: "Quantity",
      render: (b) => (
        <span className="tabular-nums font-semibold">
          {b.quantity_remaining}
        </span>
      ),
      sortable: true,
    },
    {
      key: "purchase_price",
      header: "Purchase Price",
      render: (b) => (
        <span className="tabular-nums text-muted-foreground">
          Rs. {b.purchase_price}
        </span>
      ),
      sortable: true,
    },
    {
      key: "selling_price",
      header: "Selling Price",
      render: (b) => (
        <span className="tabular-nums font-medium">
          Rs. {b.selling_price}
        </span>
      ),
      sortable: true,
    },
    {
      key: "level",
      header: "Stock Level",
      render: (b) => {
        const level = Math.min((b.quantity_remaining / 100) * 100, 100);
        return (
          <div className="w-24">
            <Progress value={level} className="h-2" />
          </div>
        );
      },
    },
  ];

  // Handle pagination
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams({
      offset: (page - 1) * limit,
    });
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Stock Batches"
        description="Manage FIFO-based inventory batches"
        actions={<StockBatchFormDialog onSuccess={refetch} />}
        center={<SearchToolbar
  value={params.q || ""}
  onChange={(value) =>
    setParams((prev) => ({
      ...prev,
      q: value,
      offset: 0, // Reset pagination on search
    }))
  }
/>}
      />

      <DataTable
  data={data}
  columns={columns}
  onSort={handleSort}
  sortBy={params.order_by}
  sortDir={params.order_dir}
/>

<Pagination
  total={count}
  limit={params.limit || 10}
  offset={params.offset || 0}
  onChange={handlePageChange}
/>
    </div>
  );
}