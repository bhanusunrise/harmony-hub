import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { TransactionFormDialog } from "@/components/TransactionFormDialog";
import { Pagination } from "@/components/Pagination";
import { SearchToolbar } from "@/components/SearchToolBar";
import { toast } from "sonner";

import { useTransactions } from "@/hooks/transactions/useTransactions";
import { useCreateTransaction } from "@/hooks/transactions/useCreateTransaction";

import type { Transaction } from "@/api/transactions/_types";

/**
 * TransactionsPage
 * Page for managing transactions including listing and creation.
 * Extended with search, sorting, and pagination support.
 */
export default function TransactionsPage() {
  // State
  const [search, setSearch] = useState("");

  /**
   * Data fetching with controlled query params.
   */
  const {
    data,
    count,
    params,
    setParams,
    refetch,
  } = useTransactions({
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
  });

  const { createTransaction } = useCreateTransaction();

  /**
   * Helper to identify positive transaction types.
   */
  const positiveTypes = ["cash_in", "sale", "supplier_return_refund"];

  const isPositive = (type: string) => positiveTypes.includes(type);

  /**
   * Formats transaction type label for display.
   */
  const formatTypeLabel = (type: string) => {
    switch (type) {
      case "cash_in":
        return "Cash In";
      case "cash_out":
        return "Cash Out";
      case "sale":
        return "Sale";
      case "supplier_return_refund":
        return "Supplier Refund";
      default:
        return type.replace(/_/g, " ");
    }
  };

  /**
   * Create a new transaction.
   */
  const handleAdd = async (
    payload: Omit<
      Transaction,
      "id" | "created_at" | "from_account" | "to_account"
    >
  ) => {
    try {
      await createTransaction(payload);
      toast.success("Transaction created");
      refetch();
    } catch {
      toast.error("Failed to create transaction");
    }
  };

  /**
   * Handles search input and resets pagination.
   */
  const handleSearch = (value: string) => {
    setSearch(value);
    setParams({
      q: value,
      offset: 0,
    });
  };

  /**
   * Handles sorting logic.
   * Toggles direction when the same column is selected.
   */
  const handleSort = (column: string) => {
    setParams({
      order_by: column as "created_at" | "amount",
      order_dir:
        params.order_by === column && params.order_dir === "asc"
          ? "desc"
          : "asc",
      offset: 0,
    });
  };

  /**
   * Handles pagination.
   */
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams({
      offset: (page - 1) * limit,
    });
  };

  /**
   * Table column configuration.
   */
  const columns: Column<Transaction>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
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
            isPositive(t.type)
              ? "text-green-600 font-medium"
              : "text-red-600 font-medium"
          }
        >
          {formatTypeLabel(t.type)}
        </span>
      ),
    },
    {
      key: "account",
      header: "Account",
      render: (t) => (
        <span>
          {isPositive(t.type)
            ? t.to_account?.name
            : t.from_account?.name}
        </span>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      sortable: true,
      render: (t) => (
        <span
          className={
            isPositive(t.type)
              ? "text-green-600 font-semibold"
              : "text-red-600 font-semibold"
          }
        >
          {isPositive(t.type) ? "+" : "-"} {t.amount}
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
      sortable: true,
      render: (t) => new Date(t.created_at).toLocaleString(),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Transactions"
        description="Manage cash in and cash out"
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search transactions..."
          />
        }
        actions={<TransactionFormDialog onSubmit={handleAdd} />}
      />

      {/* Data Table */}
      <DataTable
        data={data}
        columns={columns}
        onSort={handleSort}
        sortBy={params.order_by}
        sortDir={params.order_dir}
      />

      {/* Pagination */}
      <Pagination
        total={count}
        limit={params.limit || 10}
        offset={params.offset || 0}
        onChange={handlePageChange}
      />
    </div>
  );
}