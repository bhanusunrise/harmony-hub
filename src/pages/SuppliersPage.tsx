import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { SupplierFormDialog } from "@/components/SupplierFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Pagination } from "@/components/Pagination";
import { SearchToolbar } from "@/components/SearchToolBar";
import { toast } from "sonner";

import { useSuppliers } from "@/hooks/suppliers/useSuppliers";
import { useCreateSupplier } from "@/hooks/suppliers/useCreateSupplier";
import { useUpdateSupplier } from "@/hooks/suppliers/useUpdateSupplier";
import { useDeleteSupplier } from "@/hooks/suppliers/useDeleteSupplier";

import type { Supplier } from "@/api/suppliers/_types";

/**
 * SuppliersPage
 * Page for managing suppliers including create, update, delete, and listing.
 * Extended with search, sorting, and pagination support.
 */
export default function SuppliersPage() {
  // State for editing dialog
  const [editItem, setEditItem] = useState<Supplier | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Data fetching with controlled query parameters
  const {
    data,
    count,
    params,
    setParams,
    refetch,
  } = useSuppliers({
    limit: 10,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createSupplier } = useCreateSupplier();
  const { updateSupplier } = useUpdateSupplier();
  const { deleteSupplier } = useDeleteSupplier();

  /**
   * Creates a new supplier.
   */
  const handleAdd = async (
    supplier: Omit<Supplier, "id" | "created_at">
  ) => {
    try {
      await createSupplier(supplier);
      toast.success("Supplier created");
      refetch();
    } catch {
      toast.error("Failed to create supplier");
    }
  };

  /**
   * Updates an existing supplier.
   */
  const handleUpdate = async (
    supplier: Omit<Supplier, "id" | "created_at">
  ) => {
    if (!editItem) return;

    try {
      await updateSupplier(editItem.id, supplier);
      toast.success("Supplier updated");
      setEditOpen(false);
      setEditItem(null);
      refetch();
    } catch {
      toast.error("Failed to update supplier");
    }
  };

  /**
   * Deletes a supplier by id.
   */
  const handleDelete = async (id: number) => {
    try {
      await deleteSupplier({ id });
      toast.success("Supplier deleted");
      refetch();
    } catch {
      toast.error("Failed to delete supplier");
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
      order_by: column as "id" | "name" | "email" | "created_at",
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

  // Table configuration
  const columns: Column<Supplier>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (s) => (
        <span className="font-mono text-xs text-muted-foreground">
          {s.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (s) => (
        <span className="font-medium text-foreground">{s.name}</span>
      ),
    },
    {
      key: "email",
      header: "Email",
      sortable: true,
      render: (s) => (
        <span className="text-sm text-muted-foreground">
          {s.email || "-"}
        </span>
      ),
    },
    {
      key: "phone",
      header: "Phone",
      render: (s) => (
        <span className="font-mono text-sm">
          {s.phone || "-"}
        </span>
      ),
    },
    {
      key: "address",
      header: "Address",
      render: (s) => (
        <span className="text-sm text-muted-foreground">
          {s.address || "-"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-24",
      render: (s) => (
        <EditDeleteActions
          itemLabel="supplier"
          onEdit={() => {
            setEditItem(s);
            setEditOpen(true);
          }}
          onDelete={() => handleDelete(s.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Suppliers"
        description="Manage suppliers and vendor details"
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search suppliers..."
          />
        }
        actions={<SupplierFormDialog onSubmit={handleAdd} />}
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

      {/* Edit Dialog */}
      <SupplierFormDialog
        onSubmit={handleUpdate}
        editData={editItem}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
      />
    </div>
  );
}