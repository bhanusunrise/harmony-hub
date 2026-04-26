/**
 * Description: Page for managing warehouses (locations).
 * Notes:
 * - Supports create, update, delete operations.
 * - Integrated with search, sorting, and pagination.
 * - Uses reusable SearchToolbar and Pagination components.
 */

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { WarehouseFormDialog } from "@/components/WarehouseFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Pagination } from "@/components/Pagination";
import { SearchToolbar } from "@/components/SearchToolBar";
import { toast } from "sonner";

import { useLocations } from "@/hooks/locations/useLocations";
import { useCreateLocation } from "@/hooks/locations/useCreateLocation";
import { useUpdateLocation } from "@/hooks/locations/useUpdateLocation";
import { useDeleteLocation } from "@/hooks/locations/useDeleteLocation";

import type { Location } from "@/api/locations/_types";

export default function WarehousePage() {
  /**
   * Description: Local UI state for editing and search input.
   */
  const [editWarehouse, setEditWarehouse] = useState<Location | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [search, setSearch] = useState("");

  /**
   * Description: Locations data hook with controlled params.
   */
  const {
    data,
    count,
    params,
    setParams,
    refetch,
  } = useLocations({
    limit: 10,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createLocation } = useCreateLocation();
  const { updateLocation } = useUpdateLocation();
  const { deleteLocation } = useDeleteLocation();

  /**
   * Description: Create a new warehouse.
   */
  const handleAdd = async (
    warehouse: Omit<Location, "id" | "created_at">
  ) => {
    try {
      await createLocation(warehouse);
      toast.success("Warehouse created");
      refetch();
    } catch {
      toast.error("Failed to create warehouse");
    }
  };

  /**
   * Description: Update an existing warehouse.
   */
  const handleUpdate = async (
    warehouse: Omit<Location, "id" | "created_at">
  ) => {
    if (!editWarehouse) return;

    try {
      await updateLocation(editWarehouse.id, warehouse);
      toast.success("Warehouse updated");
      setEditOpen(false);
      setEditWarehouse(null);
      refetch();
    } catch {
      toast.error("Failed to update warehouse");
    }
  };

  /**
   * Description: Delete a warehouse by ID.
   */
  const handleDelete = async (id: number) => {
    try {
      await deleteLocation({ id });
      toast.success("Warehouse deleted");
      refetch();
    } catch {
      toast.error("Failed to delete warehouse");
    }
  };

  /**
   * Description: Handle search input.
   * Notes: Resets pagination when searching.
   */
  const handleSearch = (value: string) => {
    setSearch(value);
    setParams((prev) => ({
      ...prev,
      q: value,
      offset: 0,
    }));
  };

  /**
   * Description: Handle column sorting.
   * Notes: Toggles sort direction when same column is clicked.
   */
  const handleSort = (column: string) => {
    setParams((prev) => ({
      ...prev,
      order_by: column as "id" | "name" | "created_at",
      order_dir:
        prev.order_by === column && prev.order_dir === "asc"
          ? "desc"
          : "asc",
      offset: 0,
    }));
  };

  /**
   * Description: Handle pagination changes.
   */
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams((prev) => ({
      ...prev,
      offset: (page - 1) * limit,
    }));
  };

  /**
   * Description: Table column configuration.
   */
  const columns: Column<Location>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (w) => (
        <span className="font-mono text-xs text-muted-foreground">
          {w.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Warehouse Name",
      sortable: true,
      render: (w) => (
        <span className="font-medium">{w.name}</span>
      ),
    },
    {
      key: "description",
      header: "Description",
      render: (w) => (
        <span className="text-sm text-muted-foreground">
          {w.description || "-"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-24",
      render: (w) => (
        <EditDeleteActions
          itemLabel="warehouse"
          onEdit={() => {
            setEditWarehouse(w);
            setEditOpen(true);
          }}
          onDelete={() => handleDelete(w.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Warehouses"
        description="Manage storage locations / warehouses"
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search warehouses..."
          />
        }
        actions={<WarehouseFormDialog onSubmit={handleAdd} />}
      />

      {/* Data Table */}
      <DataTable
        data={data}
        columns={columns}
        onSort={handleSort}
        sortBy={params.order_by}
        sortDir={params.order_dir}
      />

      {/* Pagination */}
      <Pagination
        total={count}
        limit={params.limit || 10}
        offset={params.offset || 0}
        onChange={handlePageChange}
      />

      {/* Edit Dialog */}
      <WarehouseFormDialog
        onSubmit={handleUpdate}
        editData={editWarehouse}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
      />
    </div>
  );
}