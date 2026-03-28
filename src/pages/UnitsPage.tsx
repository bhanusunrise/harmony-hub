import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { UnitFormDialog } from "@/components/UnitFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { toast } from "sonner";

import { useUnits } from "@/hooks/units/useUnits";
import { useCreateUnit } from "@/hooks/units/useCreateUnit";
import { useUpdateUnit } from "@/hooks/units/useUpdateUnit";
import { useDeleteUnit } from "@/hooks/units/useDeleteUnit";

import type { Unit } from "@/api/units/_types";

export default function UnitsPage() {
  const [editItem, setEditItem] = useState<Unit | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  // 🔹 HOOKS
  const { data, refetch } = useUnits({
    limit: 50,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createUnit } = useCreateUnit();
  const { updateUnit } = useUpdateUnit();
  const { deleteUnit } = useDeleteUnit();

  // 🔹 CREATE
  const handleAdd = async (unit: Omit<Unit, "id" | "created_at">) => {
    try {
      await createUnit(unit);
      toast.success("Unit created");
      refetch();
    } catch {
      toast.error("Failed to create unit");
    }
  };

  // 🔹 UPDATE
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

  // 🔹 DELETE
  const handleDelete = async (id: number) => {
    try {
      await deleteUnit({ id });
      toast.success("Unit deleted");
      refetch();
    } catch {
      toast.error("Failed to delete unit");
    }
  };

  // 🔹 TABLE COLUMNS
  const columns: Column<Unit>[] = [
    {
      key: "id",
      header: "ID",
      render: (u) => (
        <span className="font-mono text-xs text-muted-foreground">
          {u.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      render: (u) => (
        <span className="font-medium text-foreground">{u.name}</span>
      ),
    },
    {
      key: "abbravation",
      header: "Abbr",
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
        actions={<UnitFormDialog onSubmit={handleAdd} />}
      />

      <DataTable data={data} columns={columns}/>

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