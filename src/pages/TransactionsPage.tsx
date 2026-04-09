"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { TransactionFormDialog } from "@/components/TransactionFormDialog";
import { toast } from "sonner";

import { useTransactions } from "@/hooks/transactions/useTransactions";
import { useCreateTransaction } from "@/hooks/transactions/useCreateTransaction";

import type { Transaction } from "@/api/transactions/_types";

export default function TransactionsPage() {
  // 🔹 HOOKS
  const { data, refetch } = useTransactions({
    limit: 50,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
  });

  const { createTransaction } = useCreateTransaction();

  // 🔹 CREATE
  const handleAdd = async (
    payload: Omit<Transaction, "id" | "created_at" | "from_account" | "to_account">
  ) => {
    try {
      await createTransaction(payload);
      toast.success("Transaction created");
      refetch();
    } catch {
      toast.error("Failed to create transaction");
    }
  };

  // 🔹 TABLE COLUMNS
  const columns: Column<Transaction>[] = [
    {
      key: "id",
      header: "ID",
      render: (t) => (
        <span className="font-mono text-xs text-muted-foreground">
          {t.id}
        </span>
      ),
    },
    {
      key: "type",
      header: "Type",
      render: (t) => (
        <span
          className={
            t.type === "cash_in"
              ? "text-green-600 font-medium"
              : "text-red-600 font-medium"
          }
        >
          {t.type === "cash_in" ? "Cash In" : "Cash Out"}
        </span>
      ),
    },
    {
      key: "account",
      header: "Account",
      render: (t) => (
        <span>
          {t.type === "cash_in"
            ? t.to_account?.name
            : t.from_account?.name}
        </span>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      render: (t) => (
        <span
          className={
            t.type === "cash_in"
              ? "text-green-600 font-semibold"
              : "text-red-600 font-semibold"
          }
        >
          {t.type === "cash_in" ? "+" : "-"} {t.amount}
        </span>
      ),
    },
    {
      key: "description",
      header: "Description",
      render: (t) => t.description || "-",
    },
    {
      key: "created_at",
      header: "Date",
      render: (t) =>
        new Date(t.created_at).toLocaleString(),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Transactions"
        description="Manage cash in and cash out"
        actions={<TransactionFormDialog onSubmit={handleAdd} />}
      />

      <DataTable data={data} columns={columns} />
    </div>
  );
}