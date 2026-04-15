"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { ItemFormDialog } from "@/components/ItemFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { toast } from "sonner";

import { useItems } from "@/hooks/items/useItems";
import { useCreateItem } from "@/hooks/items/useCreateItem";
import { useUpdateItem } from "@/hooks/items/useUpdateItem";
import { useDeleteItem } from "@/hooks/items/useDeleteItem";

import type { Item } from "@/api/items/_types";

export default function ItemsPage() {
  const [editItem, setEditItem] = useState<Item | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const { data, refetch } = useItems({
    limit: 50,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createItem } = useCreateItem();
  const { updateItem } = useUpdateItem();
  const { deleteItem } = useDeleteItem();

  // 🔹 CREATE
  const handleAdd = async (item: Omit<Item, "id" | "created_at" | "units">) => {
    try {
      await createItem(item);
      toast.success("Item created");
      refetch();
    } catch {
      toast.error("Failed to create item");
    }
  };

  // 🔹 UPDATE
  const handleUpdate = async (item: Omit<Item, "id" | "created_at" | "units">) => {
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

  // 🔹 DELETE
  const handleDelete = async (id: number) => {
    try {
      await deleteItem({ id });
      toast.success("Item deleted");
      refetch();
    } catch {
      toast.error("Failed to delete item");
    }
  };

  // 🔹 TABLE COLUMNS
  const columns: Column<Item>[] = [
    {
      key: "id",
      header: "ID",
      render: (i) => (
        <span className="font-mono text-xs text-muted-foreground">
          {i.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      render: (i) => <span className="font-medium">{i.name}</span>,
    },
    {
      key: "barcode",
      header: "Barcode",
      render: (i) => (
        <span className="font-mono text-xs">
          {i.barcode || "-"}
        </span>
      ),
    },
    {
      key: "category",
      header: "Category",
    },
    {
      key: "unit",
      header: "Unit",
      render: (i) => (
        <span className="text-sm">
          {i.units?.abbravation || "-"}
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
        actions={<ItemFormDialog onSubmit={handleAdd} />}
      />

      <DataTable data={data} columns={columns} />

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