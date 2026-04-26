import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { Pagination } from "@/components/Pagination";
import { StatusBadge } from "@/components/StatusBadge";
import { AddInventoryDialog } from "@/components/AddInventoryDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { useInventory } from "@/hooks/inventory/useInventory";
import { useReduceInventory } from "@/hooks/inventory/useReduceInventory";
import { useToast } from "@/hooks/use-toast";
import { SearchToolbar } from "@/components/SearchToolBar";

export default function InventoryPage() {
  /**
   * Inventory hook with query state.
   */
  const { data, count, error, params, setParams, setSearch } = useInventory();

  const { reduceInventory } = useReduceInventory();
  const { toast } = useToast();

  /**
   * Local search input state (UI controlled).
   */
  const [search, setSearchInput] = useState("");

  /**
   * Default pagination values.
   */
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;

  /**
   * Handle search input change.
   * Updates local state and triggers backend search.
   */
  const handleSearch = (value: string) => {
    setSearchInput(value);
    setSearch(value);
  };

  /**
   * Transform backend data into UI-friendly format.
   */
  const mappedData = data.map((i) => ({
    ...i,
    name: i.items?.name ?? `Item #${i.item_id}`,
    location: i.locations?.name ?? `Location #${i.location_id}`,
    status:
      i.quantity === 0
        ? "out-of-stock"
        : i.quantity <= 10
        ? "low-stock"
        : "in-stock",
  }));

  /**
   * Reduce inventory to zero (acts as delete).
   */
  const handleDelete = async (item: any) => {
    await reduceInventory({
      item_id: item.item_id,
      location_id: item.location_id,
      quantity: item.quantity,
    });

    toast({
      title: "Inventory Cleared",
      description: `${item.name} stock reduced to 0`,
    });

    /**
     * Trigger refresh while keeping params stable.
     */
    setParams({});
  };

  /**
   * Handle sorting using DataTable controlled pattern.
   */
  const handleSort = (column: string) => {
    setParams({
      order_by: column,
      order_dir:
        params.order_by === column && params.order_dir === "asc"
          ? "desc"
          : "asc",
    });
  };

  /**
   * Handle pagination page change.
   */
  const handlePageChange = (page: number) => {
    setParams({
      offset: (page - 1) * limit,
    });
  };

  /**
   * Table column configuration.
   */
  const columns: Column<any>[] = [
    {
      key: "name",
      header: "Item",
      sortable: true,
      render: (i) => (
        <span className="font-medium text-foreground">{i.name}</span>
      ),
    },
    {
      key: "quantity",
      header: "Qty",
      className: "text-right",
      sortable: true,
      render: (i) => (
        <span className="tabular-nums">
          {i.quantity.toLocaleString()}
        </span>
      ),
    },
    {
      key: "location",
      header: "Location",
      sortable: true,
    },
    {
      key: "status",
      header: "Status",
      render: (i) => <StatusBadge status={i.status} />,
    },
    {
      key: "actions",
      header: "",
      render: (i) => (
        <EditDeleteActions
          itemLabel="inventory item"
          onEdit={() =>
            toast({
              title: "Edit",
              description: "Coming soon",
            })
          }
          onDelete={() => handleDelete(i)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Inventory"
        description="Track stock per location"
        /**
         * Centered search toolbar.
         */
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search stocks..."
          />
        }
        actions={<AddInventoryDialog onSuccess={() => setParams({})} />}
      />

      <DataTable
        data={mappedData}
        columns={columns}
        onSort={handleSort}
        sortBy={params.order_by}
        sortDir={params.order_dir}
      />

      <Pagination
        total={count}
        limit={limit}
        offset={offset}
        onChange={handlePageChange}
      />

      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}
    </div>
  );
}