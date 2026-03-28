import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { SupplierOrderFormDialog } from "@/components/SupplierOrderFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { toast } from "sonner";

import { useSupplierOrders } from "@/hooks/supplier_orders/useSupplierOrders";
import { useCreateSupplierOrder } from "@/hooks/supplier_orders/useCreateSupplierOrder";
import { useUpdateSupplierOrder } from "@/hooks/supplier_orders/useUpdateSupplierOrder";
import { useDeleteSupplierOrder } from "@/hooks/supplier_orders/useDeleteSupplierOrder";

import type { SupplierOrder } from "@/api/supplier_orders/_types";

export default function SupplierOrdersPage() {
  const [editItem, setEditItem] = useState<SupplierOrder | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const { data, refetch } = useSupplierOrders({
    limit: 50,
    offset: 0,
    order_dir: "desc",
  });

  const { createSupplierOrder } = useCreateSupplierOrder();
  const { updateSupplierOrder } = useUpdateSupplierOrder();
  const { deleteSupplierOrder } = useDeleteSupplierOrder();

  const handleAdd = async (payload: any) => {
    try {
      await createSupplierOrder(payload);
      toast.success("Order created");
      refetch();
    } catch {
      toast.error("Failed to create order");
    }
  };

  const handleUpdate = async (payload: any) => {
    if (!editItem) return;

    try {
      await updateSupplierOrder(editItem.id, payload);
      toast.success("Order updated");
      setEditOpen(false);
      setEditItem(null);
      refetch();
    } catch {
      toast.error("Failed to update order");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteSupplierOrder(id);
      toast.success("Order deleted");
      refetch();
    } catch {
      toast.error("Failed to delete order");
    }
  };

  const columns: Column<SupplierOrder>[] = [
    {
      key: "id",
      header: "ID",
      render: (o) => (
        <span className="font-mono text-xs text-muted-foreground">
          #{o.id}
        </span>
      ),
    },
    {
      key: "supplier",
      header: "Supplier",
      render: (o) => (
        <span className="font-medium">
          {o.suppliers?.name || "—"}
        </span>
      ),
    },
    {
      key: "ordered_data",
      header: "Ordered Date",
    },
    {
      key: "expected_date",
      header: "Expected Date",
    },
    {
      key: "items",
      header: "Items",
      render: (o) => (
        <span className="text-sm text-muted-foreground">
          {o.supplier_order_items?.length || 0} items
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-24",
      render: (o) => (
        <EditDeleteActions
          itemLabel="order"
          onEdit={() => {
            setEditItem(o);
            setEditOpen(true);
          }}
          onDelete={() => handleDelete(o.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Supplier Orders"
        description="Manage supplier purchase orders"
        actions={<SupplierOrderFormDialog onSubmit={handleAdd} />}
      />

      <DataTable data={data} columns={columns} />

      <SupplierOrderFormDialog
        onSubmit={handleUpdate}
        editData={editItem}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
      />
    </div>
  );
}