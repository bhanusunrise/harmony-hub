"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { SupplierOrderFormDialog } from "@/components/SupplierOrderFormDialog";
import { SupplierOrderPaymentDialog } from "@/components/SupplierOrderPaymentDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { useSupplierOrders } from "@/hooks/supplier_orders/useSupplierOrders";
import { useCreateSupplierOrder } from "@/hooks/supplier_orders/useCreateSupplierOrder";
import { useUpdateSupplierOrder } from "@/hooks/supplier_orders/useUpdateSupplierOrder";
import { useDeleteSupplierOrder } from "@/hooks/supplier_orders/useDeleteSupplierOrder";

import type { SupplierOrder } from "@/api/supplier_orders/_types";
import { Coins } from "lucide-react";

export default function SupplierOrdersPage() {
  const [editItem, setEditItem] = useState<SupplierOrder | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const [paymentOrder, setPaymentOrder] = useState<SupplierOrder | null>(null);
  const [paymentOpen, setPaymentOpen] = useState(false);

  const { data, refetch } = useSupplierOrders({
    limit: 50,
    offset: 0,
    order_dir: "desc",
  });

  const { createSupplierOrder } = useCreateSupplierOrder();
  const { updateSupplierOrder } = useUpdateSupplierOrder();
  const { deleteSupplierOrder } = useDeleteSupplierOrder();

  // 🔹 CREATE
  const handleAdd = async (payload: any) => {
    try {
      await createSupplierOrder(payload);
      toast.success("Order created");
      refetch();
    } catch {
      toast.error("Failed to create order");
    }
  };

  // 🔹 UPDATE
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

  // 🔹 DELETE
  const handleDelete = async (id: number) => {
    try {
      await deleteSupplierOrder(id);
      toast.success("Order deleted");
      refetch();
    } catch {
      toast.error("Failed to delete order");
    }
  };

  // 🔥 OPEN PAYMENT DIALOG
  const openPayment = (order: SupplierOrder) => {
  setPaymentOrder(order);
  setPaymentOpen(true);
};

  const columns: Column<SupplierOrder>[] = [
    {
      key: "id",
      header: "ID",
      render: (o) => <span className="font-mono text-xs">#{o.id}</span>,
    },
    {
      key: "supplier",
      header: "Supplier",
      render: (o) => <span>{o.suppliers?.name}</span>,
    },
    {
      key: "total",
      header: "Total",
      render: (o) => <span>{o.total_amount ?? 0}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (o) => (
        <span className={o.status === "paid" ? "text-green-600" : "text-yellow-600"}>
          {o.status}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (o) => (
        <div className="flex gap-2">
          {o.status !== "paid" && (
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openPayment(o)}>
              <Coins className="ml-1 h-4 w-4 text-green-800"/>
            </Button>
          )}

          <EditDeleteActions
            itemLabel="order"
            onEdit={() => {
              setEditItem(o);
              setEditOpen(true);
            }}
            onDelete={() => handleDelete(o.id)}
          />
        </div>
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

      {/* 🔹 Edit Dialog */}
      <SupplierOrderFormDialog
        onSubmit={handleUpdate}
        editData={editItem}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
      />

      {/* 🔥 Payment Dialog */}
      <SupplierOrderPaymentDialog
        order={paymentOrder}
        open={paymentOpen}
        onOpenChange={setPaymentOpen}
        onSuccess={refetch}
      />
    </div>
  );
}