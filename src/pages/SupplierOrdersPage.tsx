/**
 * SupplierOrdersPage
 * Displays supplier orders with search, sorting,
 * pagination, editing, and payment handling.
 */

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { SupplierOrderFormDialog } from "@/components/SupplierOrderFormDialog";
import { SupplierOrderPaymentDialog } from "@/components/SupplierOrderPaymentDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Coins } from "lucide-react";

import { SearchToolbar } from "@/components/SearchToolBar";
import { Pagination } from "@/components/Pagination";

import { useSupplierOrders } from "@/hooks/supplier_orders/useSupplierOrders";
import { useCreateSupplierOrder } from "@/hooks/supplier_orders/useCreateSupplierOrder";
import { useUpdateSupplierOrder } from "@/hooks/supplier_orders/useUpdateSupplierOrder";
import { useDeleteSupplierOrder } from "@/hooks/supplier_orders/useDeleteSupplierOrder";

import type { SupplierOrder } from "@/api/supplier_orders/_types";
import { useSupplierOrder } from "@/hooks/supplier_orders/useSupplierOrder";

export default function SupplierOrdersPage() {
  /**
   * Local search state.
   */
  const [search, setSearch] = useState("");

  /**
   * Edit dialog state.
   */
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<SupplierOrder | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  /**
   * Payment dialog state.
   */
  const [paymentOrder, setPaymentOrder] = useState<SupplierOrder | null>(null);
  const [paymentOpen, setPaymentOpen] = useState(false);

  /**
   * Supplier orders hook with query params.
   */
  const {
    data,
    count,
    params,
    setParams,
    error,
  } = useSupplierOrders({
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
  });

  const { createSupplierOrder } = useCreateSupplierOrder();
  const { updateSupplierOrder } = useUpdateSupplierOrder();
  const { deleteSupplierOrder } = useDeleteSupplierOrder();
  const {
  data: fullOrder,
  loading: loadingOrder,
} = useSupplierOrder(selectedOrderId || undefined);

  /**
   * Create supplier order.
   */
  const handleAdd = async (payload: any) => {
    try {
      await createSupplierOrder(payload);
      toast.success("Order created");

      /**
       * Refetch happens automatically via hook state,
       * but this ensures immediate refresh.
       */
      setParams({ offset: 0 });
    } catch {
      toast.error("Failed to create order");
    }
  };

  /**
   * Update supplier order.
   */
  const handleUpdate = async (payload: any) => {
    if (!editItem) return;

    try {
      await updateSupplierOrder(editItem.id, payload);
      toast.success("Order updated");

      setEditOpen(false);
      setEditItem(null);

      setParams({ offset: params.offset });
    } catch {
      toast.error("Failed to update order");
    }
  };

  /**
   * Delete supplier order.
   */
  const handleDelete = async (id: number) => {
    try {
      await deleteSupplierOrder(id);
      toast.success("Order deleted");

      setParams({ offset: params.offset });
    } catch {
      toast.error("Failed to delete order");
    }
  };

  /**
   * Open payment dialog.
   */
  const openPayment = (order: SupplierOrder) => {
    setPaymentOrder(order);
    setPaymentOpen(true);
  };

  /**
   * Handle search input.
   * Resets pagination.
   */
  const handleSearch = (value: string) => {
    setSearch(value);

    setParams({
      q: value,
      offset: 0,
    });
  };

  /**
   * Handle sorting.
   */
  const handleSort = (column: string) => {
    setParams({
      order_by: column,
      order_dir:
        params.order_by === column && params.order_dir === "asc"
          ? "desc"
          : "asc",
      offset: 0,
    });
  };

  /**
   * Handle pagination.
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
  const columns: Column<SupplierOrder>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (o) => (
        <span className="font-mono text-xs">#{o.id}</span>
      ),
    },
    {
      key: "supplier_name",
      header: "Supplier",
      sortable: true,
      render: (o) => (
        <span>
          {/* Supports both old and new backend shape */}
          {(o as any).supplier_name || o.suppliers?.name}
        </span>
      ),
    },
    {
      key: "total_amount",
      header: "Total",
      sortable: true,
      render: (o) => (
        <span>{o.total_amount ?? 0}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (o) => (
        <span
          className={
            o.status === "paid"
              ? "text-green-600"
              : "text-yellow-600"
          }
        >
          {o.status}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (o) => (
        <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => openPayment(o)}
            >
              <Coins className="ml-1 h-4 w-4 text-green-800" />
            </Button>

          <EditDeleteActions
            itemLabel="order"
            onEdit={() => {
  setSelectedOrderId(o.id);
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
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search orders..."
          />
        }
        actions={<SupplierOrderFormDialog onSubmit={handleAdd} />}
      />

      {/**
       * Error state.
       */}
      {error && <div className="text-red-500">{error}</div>}

      {/**
       * Data table with sorting.
       */}
      {!error && (
        <DataTable
          data={data}
          columns={columns}
          onSort={handleSort}
          sortBy={params.order_by}
          sortDir={params.order_dir}
        />
      )}

      {/**
       * Pagination.
       */}
      <Pagination
        total={count}
        limit={params.limit || 10}
        offset={params.offset || 0}
        onChange={handlePageChange}
      />

      {/**
       * Edit dialog.
       */}
      <SupplierOrderFormDialog
  onSubmit={handleUpdate}
  editData={fullOrder}
  open={editOpen}
  onOpenChange={(open) => {
    setEditOpen(open);
    if (!open) setSelectedOrderId(null); // cleanup
  }}
  triggerButton={false}
/>

      {/**
       * Payment dialog.
       */}
      <SupplierOrderPaymentDialog
        order={paymentOrder}
        open={paymentOpen}
        onOpenChange={setPaymentOpen}
        onSuccess={() => setParams({ offset: params.offset })}
      />
    </div>
  );
}