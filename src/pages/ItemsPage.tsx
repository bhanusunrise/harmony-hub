import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { ItemFormDialog } from "@/components/ItemFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Pagination } from "@/components/Pagination";
import { SearchToolbar } from "@/components/SearchToolBar";
import { toast } from "sonner";

import { useItems } from "@/hooks/items/useItems";
import { useCreateItem } from "@/hooks/items/useCreateItem";
import { useUpdateItem } from "@/hooks/items/useUpdateItem";
import { useDeleteItem } from "@/hooks/items/useDeleteItem";

import type { Item } from "@/api/items/_types";

/**
 * Description: Items management page with search, sorting, and pagination.
 * Notes:
 * - Uses view-based backend (unit_name, abbravation).
 * - Fully controlled via hook params.
 */
export default function ItemsPage() {
  // State
  const [editItem, setEditItem] = useState<Item | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [search, setSearch] = useState("");

  /**
   * Description: Data fetching with controlled query params.
   */
  const {
    data,
    count,
    params,
    setParams,
    refetch,
  } = useItems({
    limit: 10,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createItem } = useCreateItem();
  const { updateItem } = useUpdateItem();
  const { deleteItem } = useDeleteItem();

  /**
   * Description: Handle item creation.
   */
  const handleAdd = async (
    item: Omit<Item, "id" | "created_at" | "unit_name" | "abbravation">
  ) => {
    try {
      await createItem(item);
      toast.success("Item created");
      refetch();
    } catch {
      toast.error("Failed to create item");
    }
  };

  /**
   * Description: Handle item update.
   */
  const handleUpdate = async (
    item: Omit<Item, "id" | "created_at" | "unit_name" | "abbravation">
  ) => {
    if (!editItem) return;

    try {
      await updateItem(editItem.id, item);
      toast.success("Item updated");
      setEditOpen(false);
      setEditItem(null);
      refetch();
    } catch {
      toast.error("Failed to update item");
    }
  };

  /**
   * Description: Handle item deletion.
   */
  const handleDelete = async (id: number) => {
    try {
      await deleteItem({ id });
      toast.success("Item deleted");
      refetch();
    } catch {
      toast.error("Failed to delete item");
    }
  };

  /**
   * Description: Handle search input.
   * Notes: Resets pagination when searching.
   */
  const handleSearch = (value: string) => {
    setSearch(value);
    setParams({
      q: value,
      offset: 0,
    });
  };

  /**
   * Description: Handle column sorting.
   */
  const handleSort = (column: string) => {
    setParams({
      order_by: column as
        | "id"
        | "name"
        | "category"
        | "status"
        | "created_at"
        | "unit_name",
      order_dir:
        params.order_by === column && params.order_dir === "asc"
          ? "desc"
          : "asc",
      offset: 0,
    });
  };

  /**
   * Description: Handle pagination changes.
   */
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams({
      offset: (page - 1) * limit,
    });
  };

  /**
   * Description: Table column configuration.
   */
  const columns: Column<Item>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (i) => (
        <span className="font-mono text-xs text-muted-foreground">
          {i.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (i) => <span className="font-medium">{i.name}</span>,
    },
    {
      key: "barcode",
      header: "Barcode",
      sortable: true,
      render: (i) => (
        <span className="font-mono text-xs">
          {i.barcode || "-"}
        </span>
      ),
    },
    {
      key: "category",
      header: "Category",
      sortable: true,
    },
    {
      key: "unit_name",
      header: "Unit",
      sortable: true,
      render: (i) => (
        <span className="text-sm">
          {i.abbravation || "-"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-24",
      render: (i) => (
        <EditDeleteActions
          itemLabel="item"
          onEdit={() => {
            setEditItem(i);
            setEditOpen(true);
          }}
          onDelete={() => handleDelete(i.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Items"
        description="Manage inventory items"
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search items..."
          />
        }
        actions={<ItemFormDialog onSubmit={handleAdd} />}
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
      <ItemFormDialog
        onSubmit={handleUpdate}
        editData={editItem}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
      />
    </div>
  );
}