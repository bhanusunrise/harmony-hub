"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddSupplierReturnDialog } from "@/components/AddSupplierReturnDialog";
import { SupplierReturnRefundDialog } from "@/components/SupplierReturnRefundDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { useSupplierReturns } from "@/hooks/supplier_returns/useSupplierReturns";
import { useCreateSupplierReturn } from "@/hooks/supplier_returns/useCreateSupplierReturn";
import { useApproveSupplierReturn } from "@/hooks/supplier_returns/useApproveSupplierReturn";
import { useDeleteSupplierReturn } from "@/hooks/supplier_returns/useDeleteSupplierReturn";

import type { SupplierReturn } from "@/api/supplier_returns/_types";

const currentUser = { role: "admin" };

export default function SupplierReturnsPage() {
  const isAdmin = currentUser.role === "admin";

  const { data, refetch } = useSupplierReturns();
  const { createSupplierReturn } = useCreateSupplierReturn();
  const { approveSupplierReturn } = useApproveSupplierReturn();
  const { deleteSupplierReturn } = useDeleteSupplierReturn();

  const [refundItem, setRefundItem] = useState<SupplierReturn | null>(null);
  const [refundOpen, setRefundOpen] = useState(false);

  const openRefund = (r: SupplierReturn) => {
    setRefundItem(r);
    setRefundOpen(true);
  };

  const handleAdd = async (payload: any) => {
    try {
      const res = await createSupplierReturn(payload);
      toast.success(`Supplier return ${res.status}`);
      refetch();
    } catch {
      toast.error("Failed to create supplier return");
    }
  };

  const handleApprove = async (id: number) => {
    try {
      await approveSupplierReturn(id);
      toast.success("Supplier return approved");
      refetch();
    } catch {
      toast.error("Failed to approve");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteSupplierReturn(id);
      toast.success("Supplier return deleted");
      refetch();
    } catch {
      toast.error("Failed to delete");
    }
  };

  const columns: Column<SupplierReturn>[] = [
    {
      key: "id",
      header: "ID",
      render: (r) => <span className="font-mono text-xs">{r.id}</span>,
    },
    { key: "supplier_order_id", header: "Order ID" },
    { key: "reason", header: "Reason" },
    {
      key: "total_amount",
      header: "Amount",
      render: (r) => `Rs. ${r.total_amount || 0}`,
    },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusBadge status={r.status || "pending"} />,
    },
    {
      key: "actions",
      header: "",
      render: (r) => (
        <div className="flex gap-2">
          {r.status === "pending" && (
            <Button size="sm" onClick={() => handleApprove(r.id)}>
              Approve
            </Button>
          )}

          {r.status === "approved" && (
            <Button size="sm" onClick={() => openRefund(r)}>
              Refund
            </Button>
          )}

          <EditDeleteActions
            itemLabel="supplier return"
            onEdit={() => {}}
            onDelete={() => handleDelete(r.id)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Supplier Returns"
        description="Return items back to suppliers"
        actions={<AddSupplierReturnDialog onAdd={handleAdd} />}
      />

      {isAdmin && <DataTable data={data} columns={columns} />}

      {/* 🔥 Refund Dialog */}
      <SupplierReturnRefundDialog
        returnItem={refundItem}
        open={refundOpen}
        onOpenChange={setRefundOpen}
        onSuccess={refetch}
      />
    </div>
  );
}