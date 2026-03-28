import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { WarehouseFormDialog } from "@/components/WarehouseFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { toast } from "sonner";

import { useLocations } from "@/hooks/locations/useLocations";
import { useCreateLocation } from "@/hooks/locations/useCreateLocation";
import { useUpdateLocation } from "@/hooks/locations/useUpdateLocation";
import { useDeleteLocation } from "@/hooks/locations/useDeleteLocation";

import type { Location } from "@/api/locations/_types";

export default function WarehousePage() {
  const [editWarehouse, setEditWarehouse] = useState<Location | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  // 🔹 HOOKS
  const { data, refetch } = useLocations({
    limit: 50,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createLocation } = useCreateLocation();
  const { updateLocation } = useUpdateLocation();
  const { deleteLocation } = useDeleteLocation();

  // 🔹 CREATE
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

  // 🔹 UPDATE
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

  // 🔹 DELETE
  const handleDelete = async (id: number) => {
    try {
      await deleteLocation({ id });
      toast.success("Warehouse deleted");
      refetch();
    } catch {
      toast.error("Failed to delete warehouse");
    }
  };

  // 🔹 TABLE COLUMNS
  const columns: Column<Location>[] = [
    {
      key: "id",
      header: "ID",
      render: (w) => (
        <span className="font-mono text-xs text-muted-foreground">
          {w.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Warehouse Name",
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
        actions={<WarehouseFormDialog onSubmit={handleAdd} />}
      />

      <DataTable data={data} columns={columns} />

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