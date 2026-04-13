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
import { useReturnTransactions } from "@/hooks/returns/useReturnTransactions";

import { CashierReturnView } from "@/components/CashierReturnView";

import type { Return } from "@/api/returns/_types";

const currentUser = {
  role: "admin",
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
      toast.success("Return approved & refunded");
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

    // 🔥 TRANSACTION STATUS COLUMN
    {
      key: "refund",
      header: "Refund",
      render: (r) => {
        const { data: tx } = useReturnTransactions(r.id);

        if (!tx || tx.length === 0) {
          return (
            <span className="text-xs text-muted-foreground">
              Not refunded
            </span>
          );
        }

        return (
          <div className="text-xs">
            <p className="text-green-600 font-medium">
              Refunded
            </p>
            <p className="text-muted-foreground">
              {tx[0]?.accounts?.name || "Account"}
            </p>
          </div>
        );
      },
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

      {isAdmin ? (
        <DataTable data={data} columns={columns} />
      ) : (
        <CashierReturnView onAdd={handleAdd} />
      )}
    </div>
  );
}