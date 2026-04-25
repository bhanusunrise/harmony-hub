/**
 * AccountsPage
 * Page for managing accounts including create, update, delete, and listing.
 */

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { AccountFormDialog } from "@/components/AccountFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { toast } from "sonner";

import { useAccounts } from "@/hooks/accounts/useAccounts";
import { useCreateAccount } from "@/hooks/accounts/useCreateAccount";
import { useUpdateAccount } from "@/hooks/accounts/useUpdateAccount";
import { useDeleteAccount } from "@/hooks/accounts/useDeleteAccount";

import type { Account } from "@/api/accounts/_types";

export default function AccountsPage() {
  // State
  const [editItem, setEditItem] = useState<Account | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  // Data fetching
  const { data, refetch } = useAccounts({
    limit: 50,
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

  // Table configuration
  const columns: Column<Account>[] = [
    {
      key: "id",
      header: "ID",
      render: (a) => (
        <span className="font-mono text-xs text-muted-foreground">
          {a.id}
        </span>
      ),
    },
    {
      key: "name",
      header: "Name",
      render: (a) => (
        <span className="font-medium text-foreground">{a.name}</span>
      ),
    },
    {
      key: "type",
      header: "Type",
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
        actions={<AccountFormDialog onSubmit={handleAdd} />}
      />

      {/* DataTable handles loading state internally */}
      <DataTable data={data} columns={columns} />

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