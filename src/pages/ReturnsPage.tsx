/**
 * ReturnsPage
 * Page for managing product returns including create, approve, delete, and listing.
 * Extended with search, sorting, and pagination support.
 */

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddReturnDialog } from "@/components/AddReturnDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/Pagination";
import { SearchToolbar } from "@/components/SearchToolBar";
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

  // Local UI state
  const [search, setSearch] = useState("");

  // Data fetching with controlled params
  const {
    data,
    count,
    params,
    setParams,
    refetch,
  } = useReturns();

  const { createReturn } = useCreateReturn();
  const { approveReturn } = useApproveReturn();
  const { deleteReturn } = useDeleteReturn();

  // Create return
  const handleAdd = async (payload: any) => {
    try {
      const res = await createReturn(payload);
      toast.success(`Return ${res.status}`);
      refetch();
    } catch {
      toast.error("Failed to create return");
    }
  };

  // Approve return
  const handleApprove = async (id: number) => {
    try {
      await approveReturn(id);
      toast.success("Return approved & refunded");
      refetch();
    } catch {
      toast.error("Failed to approve");
    }
  };

  // Delete return
  const handleDelete = async (id: number) => {
    try {
      await deleteReturn(id);
      toast.success("Return deleted");
      refetch();
    } catch {
      toast.error("Failed to delete");
    }
  };

  /*
    Handle search input.
    Resets pagination when searching.
  */
  const handleSearch = (value: string) => {
    setSearch(value);
    setParams((prev) => ({
      ...prev,
      q: value,
      offset: 0,
    }));
  };

  /*
    Handle sorting.
    Toggles direction when same column is clicked.
  */
  const handleSort = (column: string) => {
    setParams((prev) => ({
      ...prev,
      order_by: column,
      order_dir:
        prev.order_by === column && prev.order_dir === "asc"
          ? "desc"
          : "asc",
      offset: 0,
    }));
  };

  /*
    Handle pagination changes.
  */
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams((prev) => ({
      ...prev,
      offset: (page - 1) * limit,
    }));
  };

  /*
    Component to safely fetch and display refund status per row.
    This avoids calling hooks directly inside table render functions.
  */
  function RefundCell({
  returnId,
  status,
  onApprove,
}: {
  returnId: number;
  status?: string;
  onApprove: (id: number) => void;
}) {
  const { data: tx } = useReturnTransactions(returnId);

  // If already refunded
  if (tx && tx.length > 0) {
    return (
      <div className="text-xs">
        <p className="text-green-600 font-medium">Refunded</p>
        <p className="text-muted-foreground">
          {tx[0]?.accounts?.name || "Account"}
        </p>
      </div>
    );
  }

  // If not refunded but approved → allow refund trigger
  if (status === "approved") {
    return (
      <Button
        size="sm"
        variant="outline"
        onClick={() => onApprove(returnId)}
      >
        Refund
      </Button>
    );
  }

  // Pending → no refund yet
  return (
    <span className="text-xs text-muted-foreground">
      Not refunded
    </span>
  );
}

  // Table configuration
  const columns: Column<Return>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (r) => (
        <span className="font-mono text-xs">{r.id}</span>
      ),
    },
    {
      key: "customer_name",
      header: "Customer",
      sortable: true,
    },
    {
      key: "reason",
      header: "Reason",
    },
    {
      key: "total_amount",
      header: "Amount",
      sortable: true,
      render: (r) => `Rs. ${r.total_amount || 0}`,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (r) => (
        <StatusBadge status={r.status || "pending"} />
      ),
    },
    {
      key: "refund",
      header: "Refund",
      render: (r) => <RefundCell returnId={r.id} status={r.status} onApprove={handleApprove} />,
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
        center={
          isAdmin && (
            <SearchToolbar
              value={search}
              onChange={handleSearch}
              placeholder="Search returns..."
            />
          )
        }
        actions={<AddReturnDialog onAdd={handleAdd} />}
      />

      {isAdmin ? (
        <>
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
        </>
      ) : (
        <CashierReturnView onAdd={handleAdd} />
      )}
    </div>
  );
}