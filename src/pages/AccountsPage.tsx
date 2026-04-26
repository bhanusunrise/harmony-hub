/**
 * AccountsPage
 * Page for managing accounts including create, update, delete, and listing.
 * Extended with search, sorting, and pagination support.
 */

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { AccountFormDialog } from "@/components/AccountFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Pagination } from "@/components/Pagination";
import { toast } from "sonner";

import { useAccounts } from "@/hooks/accounts/useAccounts";
import { useCreateAccount } from "@/hooks/accounts/useCreateAccount";
import { useUpdateAccount } from "@/hooks/accounts/useUpdateAccount";
import { useDeleteAccount } from "@/hooks/accounts/useDeleteAccount";

import type { Account } from "@/api/accounts/_types";
import { SearchToolbar } from "@/components/SearchToolBar";

export default function AccountsPage() {
  // State
  const [editItem, setEditItem] = useState<Account | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Data fetching (now controlled)
  const {
    data,
    count,
    params,
    setParams,
    refetch,
  } = useAccounts({
    limit: 10,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
  });

  const { createAccount } = useCreateAccount();
  const { updateAccount } = useUpdateAccount();
  const { deleteAccount } = useDeleteAccount();

  // Handlers

  // Create account
  const handleAdd = async (account: Omit<Account, "id" | "created_at">) => {
    try {
      await createAccount(account);
      toast.success("Account created");
      refetch();
    } catch {
      toast.error("Failed to create account");
    }
  };

  // Update account
  const handleUpdate = async (account: Omit<Account, "id" | "created_at">) => {
    if (!editItem) return;

    try {
      await updateAccount(editItem.id, account);
      toast.success("Account updated");
      setEditOpen(false);
      setEditItem(null);
      refetch();
    } catch {
      toast.error("Failed to update account");
    }
  };

  // Delete account
  const handleDelete = async (id: number) => {
    try {
      await deleteAccount({ id });
      toast.success("Account deleted");
      refetch();
    } catch {
      toast.error("Failed to delete account");
    }
  };

  /*
    Handle search input.
    Resets pagination when searching.
  */
  const handleSearch = (value: string) => {
    setSearch(value);
    setParams({
      q: value,
      offset: 0,
    });
  };

  /*
    Handle sorting.
    Toggles direction when same column is clicked.
  */
  const handleSort = (column: string) => {
    setParams({
      order_by: column as "id" | "name" | "type" | "created_at",
      order_dir:
        params.order_by === column && params.order_dir === "asc"
          ? "desc"
          : "asc",
      offset: 0,
    });
  };

  /*
    Handle pagination.
  */
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams({
      offset: (page - 1) * limit,
    });
  };

  // Table configuration
  const columns: Column<Account>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (a) => (
        <span className="font-mono text-xs text-muted-foreground">
          {a.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (a) => (
        <span className="font-medium text-foreground">{a.name}</span>
      ),
    },
    {
      key: "type",
      header: "Type",
      sortable: true,
      render: (a) => (
        <span className="capitalize text-sm bg-muted px-2 py-0.5 rounded">
          {a.type}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-24",
      render: (a) => (
        <EditDeleteActions
          itemLabel="account"
          onEdit={() => {
            setEditItem(a);
            setEditOpen(true);
          }}
          onDelete={() => handleDelete(a.id)}
        />
      ),
    },
  ];

  // UI Sections
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Accounts"
        description="Manage cash, bank and wallet accounts"
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search accounts..."
          />
        }
        actions={<AccountFormDialog onSubmit={handleAdd} />}
      />

      {/* Search Input */}
      <div className="flex items-center justify-between">
        <input
          type="text"
          placeholder="Search accounts..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-72 px-3 py-2 text-sm border rounded-md bg-background"
        />
      </div>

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
      <AccountFormDialog
        onSubmit={handleUpdate}
        editData={editItem}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
      />
    </div>
  );
}