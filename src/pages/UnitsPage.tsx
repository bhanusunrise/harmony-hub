import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { UnitFormDialog } from "@/components/UnitFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Pagination } from "@/components/Pagination";
import { SearchToolbar } from "@/components/SearchToolBar";
import { toast } from "sonner";

import { useUnits } from "@/hooks/units/useUnits";
import { useCreateUnit } from "@/hooks/units/useCreateUnit";
import { useUpdateUnit } from "@/hooks/units/useUpdateUnit";
import { useDeleteUnit } from "@/hooks/units/useDeleteUnit";

import type { Unit } from "@/api/units/_types";

/**
 * UnitsPage
 * Page for managing units including create, update, delete, and listing.
 * Extended with search, sorting, and pagination support.
 */
export default function UnitsPage() {
  // State
  const [editItem, setEditItem] = useState<Unit | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Data fetching (controlled via params)
  const {
    data,
    count,
    params,
    setParams,
    refetch,
  } = useUnits({
    limit: 10,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createUnit } = useCreateUnit();
  const { updateUnit } = useUpdateUnit();
  const { deleteUnit } = useDeleteUnit();

  /**
   * Creates a new unit.
   */
  const handleAdd = async (unit: Omit<Unit, "id" | "created_at">) => {
    try {
      await createUnit(unit);
      toast.success("Unit created");
      refetch();
    } catch {
      toast.error("Failed to create unit");
    }
  };

  /**
   * Updates an existing unit.
   */
  const handleUpdate = async (unit: Omit<Unit, "id" | "created_at">) => {
    if (!editItem) return;

    try {
      await updateUnit(editItem.id, unit);
      toast.success("Unit updated");
      setEditOpen(false);
      setEditItem(null);
      refetch();
    } catch {
      toast.error("Failed to update unit");
    }
  };

  /**
   * Deletes a unit by id.
   */
  const handleDelete = async (id: number) => {
    try {
      await deleteUnit({ id });
      toast.success("Unit deleted");
      refetch();
    } catch {
      toast.error("Failed to delete unit");
    }
  };

  /**
   * Handles search input and resets pagination.
   */
  const handleSearch = (value: string) => {
    setSearch(value);
    setParams({
      q: value,
      offset: 0,
    });
  };

  /**
   * Handles sorting logic.
   * Toggles direction when the same column is selected.
   */
  const handleSort = (column: string) => {
    setParams({
      order_by: column as "id" | "name" | "abbravation" | "created_at",
      order_dir:
        params.order_by === column && params.order_dir === "asc"
          ? "desc"
          : "asc",
      offset: 0,
    });
  };

  /**
   * Handles pagination.
   */
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams({
      offset: (page - 1) * limit,
    });
  };

  // Table configuration
  const columns: Column<Unit>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (u) => (
        <span className="font-mono text-xs text-muted-foreground">
          {u.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (u) => (
        <span className="font-medium text-foreground">{u.name}</span>
      ),
    },
    {
      key: "abbravation",
      header: "Abbr",
      sortable: true,
      render: (u) => (
        <span className="font-mono text-sm bg-muted px-2 py-0.5 rounded">
          {u.abbravation}
        </span>
      ),
    },
    {
      key: "description",
      header: "Description",
    },
    {
      key: "actions",
      header: "",
      className: "w-24",
      render: (u) => (
        <EditDeleteActions
          itemLabel="unit"
          onEdit={() => {
            setEditItem(u);
            setEditOpen(true);
          }}
          onDelete={() => handleDelete(u.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Units"
        description="Manage measurement units for items"
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search units..."
          />
        }
        actions={<UnitFormDialog onSubmit={handleAdd} />}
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
      <UnitFormDialog
        onSubmit={handleUpdate}
        editData={editItem}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
      />
    </div>
  );
}