"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddReturnDialog } from "@/components/AddReturnDialog";
import { toast } from "sonner";

import { useReturns } from "@/hooks/returns/useReturns";
import { useCreateReturn } from "@/hooks/returns/useCreateReturn";

import type { Return } from "@/api/returns/_types";

export default function ReturnsPage() {
  // 🔹 HOOKS
  const { data, refetch } = useReturns();
  const { createReturn } = useCreateReturn();

  // 🔹 CREATE
  const handleAdd = async (payload: any) => {
    try {
      await createReturn(payload);
      toast.success("Return created");
      refetch();
    } catch {
      toast.error("Failed to create return");
    }
  };

  // 🔹 TABLE COLUMNS
  const columns: Column<Return>[] = [
    {
      key: "id",
      header: "ID",
      render: (r) => (
        <span className="font-mono text-xs text-muted-foreground">
          {r.id}
        </span>
      ),
    },
    {
      key: "reference_id",
      header: "Order Ref",
      render: (r) => r.reference_id || "-",
    },
    {
      key: "customer_name",
      header: "Customer",
      render: (r) => r.customer_name || "-",
    },
    {
      key: "reason",
      header: "Reason",
      render: (r) => r.reason || "-",
    },
    {
      key: "total_amount",
      header: "Amount",
      className: "text-right",
      render: (r) => (
        <span className="tabular-nums">
          Rs. {r.total_amount?.toFixed(2) || "0.00"}
        </span>
      ),
    },
    {
      key: "created_at",
      header: "Date",
      render: (r) =>
        r.created_at
          ? new Date(r.created_at).toLocaleDateString()
          : "-",
    },
    {
      key: "status",
      header: "Status",
      render: (r) => (
        <StatusBadge status={r.status || "pending"} />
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

      <DataTable
        data={data}
        columns={columns}
      />
    </div>
  );
}