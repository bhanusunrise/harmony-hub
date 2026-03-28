import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { SupplierFormDialog } from "@/components/SupplierFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { toast } from "sonner";

import { useSuppliers } from "@/hooks/suppliers/useSuppliers";
import { useCreateSupplier } from "@/hooks/suppliers/useCreateSupplier";
import { useUpdateSupplier } from "@/hooks/suppliers/useUpdateSupplier";
import { useDeleteSupplier } from "@/hooks/suppliers/useDeleteSupplier";

import type { Supplier } from "@/api/suppliers/_types";

export default function SuppliersPage() {
  const [editItem, setEditItem] = useState<Supplier | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  // 🔹 HOOKS
  const { data, refetch } = useSuppliers({
    limit: 50,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createSupplier } = useCreateSupplier();
  const { updateSupplier } = useUpdateSupplier();
  const { deleteSupplier } = useDeleteSupplier();

  // 🔹 CREATE
  const handleAdd = async (
    supplier: Omit<Supplier, "id" | "created_at">
  ) => {
    try {
      await createSupplier(supplier);
      toast.success("Supplier created");
      refetch();
    } catch {
      toast.error("Failed to create supplier");
    }
  };

  // 🔹 UPDATE
  const handleUpdate = async (
    supplier: Omit<Supplier, "id" | "created_at">
  ) => {
    if (!editItem) return;

    try {
      await updateSupplier(editItem.id, supplier);
      toast.success("Supplier updated");
      setEditOpen(false);
      setEditItem(null);
      refetch();
    } catch {
      toast.error("Failed to update supplier");
    }
  };

  // 🔹 DELETE
  const handleDelete = async (id: number) => {
    try {
      await deleteSupplier({ id });
      toast.success("Supplier deleted");
      refetch();
    } catch {
      toast.error("Failed to delete supplier");
    }
  };

  // 🔹 TABLE COLUMNS
  const columns: Column<Supplier>[] = [
    {
      key: "id",
      header: "ID",
      render: (s) => (
        <span className="font-mono text-xs text-muted-foreground">
          {s.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      render: (s) => (
        <span className="font-medium text-foreground">{s.name}</span>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (s) => (
        <span className="text-sm text-muted-foreground">
          {s.email || "-"}
        </span>
      ),
    },
    {
      key: "phone",
      header: "Phone",
      render: (s) => (
        <span className="font-mono text-sm">
          {s.phone || "-"}
        </span>
      ),
    },
    {
      key: "address",
      header: "Address",
      render: (s) => (
        <span className="text-sm text-muted-foreground">
          {s.address || "-"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-24",
      render: (s) => (
        <EditDeleteActions
          itemLabel="supplier"
          onEdit={() => {
            setEditItem(s);
            setEditOpen(true);
          }}
          onDelete={() => handleDelete(s.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Suppliers"
        description="Manage suppliers and vendor details"
        actions={<SupplierFormDialog onSubmit={handleAdd} />}
      />

      <DataTable data={data} columns={columns} />

      <SupplierFormDialog
        onSubmit={handleUpdate}
        editData={editItem}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
      />
    </div>
  );
}