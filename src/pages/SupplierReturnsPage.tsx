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
import { SearchToolbar } from "@/components/SearchToolBar";
import { Pagination } from "@/components/Pagination";

import type { SupplierReturn, SupplierReturnView } from "@/api/supplier_returns/_types";
import { Coins } from "lucide-react";

const currentUser = { role: "admin" };

export default function SupplierReturnsPage() {
  const isAdmin = currentUser.role === "admin";

const {
  data,
  count,
  params,
  setParams,
  refetch,
} = useSupplierReturns({
  limit: 10,
  offset: 0,
  order_by: "created_at",
  order_dir: "desc",
});

const [search, setSearch] = useState("");

  const { createSupplierReturn } = useCreateSupplierReturn();
  const { approveSupplierReturn } = useApproveSupplierReturn();
  const { deleteSupplierReturn } = useDeleteSupplierReturn();

  const [refundItem, setRefundItem] = useState<SupplierReturn | null>(null);
  const [refundOpen, setRefundOpen] = useState(false);

  const openRefund = (r: SupplierReturnView) => {
  setRefundItem(r);
  setRefundOpen(true);
};

  const handleSearch = (value: string) => {
  setSearch(value);

  setParams({
    q: value,
    offset: 0,
  });
};


const handleSort = (column: string) => {
  setParams({
    order_by: column,
    order_dir:
      params.order_by === column &&
      params.order_dir === "asc"
        ? "desc"
        : "asc",
    offset: 0,
  });
};

const handlePageChange = (page: number) => {
  const limit = params.limit || 10;

  setParams({
    offset: (page - 1) * limit,
  });
};

  const handleAdd = async (payload: any) => {
    try {
      const res = await createSupplierReturn(payload);
      toast.success(`Supplier return ${res.status}`);
     setParams({
  offset: params.offset,
});
    } catch {
      toast.error("Failed to create supplier return");
    }
  };

  const handleApprove = async (id: number) => {
    try {
      await approveSupplierReturn(id);
      toast.success("Supplier return approved");
      setParams({
  offset: params.offset,
});
    } catch {
      toast.error("Failed to approve");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteSupplierReturn(id);
      toast.success("Supplier return deleted");
      setParams({
  offset: params.offset,
});
    } catch {
      toast.error("Failed to delete");
    }
  };

  const columns: Column<SupplierReturnView>[] = [
  {
    key: "id",
    header: "ID",
    sortable: true,
    render: (r) => (
      <span className="font-mono text-xs">
        #{r.id}
      </span>
    ),
  },
  {
    key: "supplier_name",
    header: "Supplier",
    sortable: true,
  },
  {
    key: "supplier_order_id",
    header: "Order ID",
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
    render: (r) => `Rs. ${r.total_amount ?? 0}`,
  },
  {
  key: "status",
  header: "Status",
  sortable: true,
  render: (r) => (
    <StatusBadge status={r.status} />
  ),
},
 {
  key: "actions",
  header: "Actions",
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

      {r.status === "approved" && (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => openRefund(r)}
        >
          <Coins className="ml-1 h-4 w-4 text-green-800" />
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
  center={
    <SearchToolbar
      value={search}
      onChange={handleSearch}
      placeholder="Search supplier returns..."
    />
  }
  actions={<AddSupplierReturnDialog onAdd={handleAdd} />}
/>

{isAdmin && (
  <>
    <DataTable
      data={data}
      columns={columns}
      onSort={handleSort}
      sortBy={params.order_by}
      sortDir={params.order_dir}
    />

    <Pagination
      total={count}
      limit={params.limit || 10}
      offset={params.offset || 0}
      onChange={handlePageChange}
    />
  </>
)}

<SupplierReturnRefundDialog
  returnItem={refundItem}
  open={refundOpen}
  onOpenChange={setRefundOpen}
  onSuccess={() =>
  setParams({
    offset: params.offset,
  })
}
/>

    </div>
  );
}