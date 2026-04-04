"use client";

import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddReturnDialog } from "@/components/AddReturnDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { useReturns } from "@/hooks/returns/useReturns";
import { useCreateReturn } from "@/hooks/returns/useCreateReturn";
import { useApproveReturn } from "@/hooks/returns/useApproveReturn";
import { useDeleteReturn } from "@/hooks/returns/useDeleteReturn";
import { CashierReturnView } from "@/components/CashierReturnView";

import type { Return } from "@/api/returns/_types";

// 🔥 TEMP: replace with your auth state
const currentUser = {
  role: "admin", // change to "cashier" to test
};

export default function ReturnsPage() {
  const isAdmin = currentUser.role === "admin";

  const { data, refetch } = useReturns();
  const { createReturn } = useCreateReturn();
  const { approveReturn } = useApproveReturn();
  const { deleteReturn } = useDeleteReturn();

  // 🔹 CREATE
  const handleAdd = async (payload: any) => {
    try {
      const res = await createReturn(payload);
      toast.success(`Return ${res.status}`);
      refetch();
    } catch {
      toast.error("Failed to create return");
    }
  };

  // 🔹 APPROVE
  const handleApprove = async (id: number) => {
    try {
      await approveReturn(id);
      toast.success("Return approved");
      refetch();
    } catch {
      toast.error("Failed to approve");
    }
  };

  // 🔹 DELETE
  const handleDelete = async (id: number) => {
    try {
      await deleteReturn(id);
      toast.success("Return deleted");
      refetch();
    } catch {
      toast.error("Failed to delete");
    }
  };

  // 🔹 ADMIN TABLE
  const columns: Column<Return>[] = [
    {
      key: "id",
      header: "ID",
      render: (r) => (
        <span className="font-mono text-xs">{r.id}</span>
      ),
    },
    {
      key: "customer_name",
      header: "Customer",
    },
    {
      key: "reason",
      header: "Reason",
    },
    {
      key: "total_amount",
      header: "Amount",
      render: (r) => `Rs. ${r.total_amount || 0}`,
    },
    {
      key: "status",
      header: "Status",
      render: (r) => (
        <StatusBadge status={r.status || "pending"} />
      ),
    },
    {
      key: "actions",
      header: "",
      render: (r) => (
        <div className="flex gap-2">
          {r.status === "pending" && (
            <Button
              size="sm"
              onClick={() => handleApprove(r.id)}
            >
              Approve
            </Button>
          )}

          <EditDeleteActions
            itemLabel="return"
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
        title="Returns"
        description="Process and track product returns"
        actions={<AddReturnDialog onAdd={handleAdd} />}
      />

      {/* 🔥 ADMIN VIEW */}
      {isAdmin ? (
        <DataTable data={data} columns={columns} />
      ) : (
        <CashierReturnView onAdd={handleAdd} />
      )}
    </div>
  );
}