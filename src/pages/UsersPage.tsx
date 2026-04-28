import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { UserFormDialog } from "@/components/UserFormDialog";
import { Pagination } from "@/components/Pagination";
import { SearchToolbar } from "@/components/SearchToolBar";

import { useUsers } from "@/hooks/users/useUsers";
import { useToast } from "@/hooks/use-toast";

import type { User } from "@/api/users/_types";
import { DeleteDialog } from "@/components/DeleteDialog";

/**
 * Description: Users management page with search, sorting, and pagination.
 * Notes:
 * - Fully controlled via hook params.
 * - Existing functionality is preserved.
 */
export default function UsersPage() {
  const { toast } = useToast();

  /**
   * Local UI state
   */
  const [editUser, setEditUser] = useState<User | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const [deleteUserItem, setDeleteUserItem] = useState<User | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [search, setSearch] = useState("");

  /**
   * Data hook with query params
   */
  const {
    data,
    count,
    params,
    setParams,
    deleteUser,
    fetchUsers,
  } = useUsers({
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
  });

  /**
   * Handle deletion
   */
  const handleDelete = async (id: number) => {
    await deleteUser(id);
    toast({ title: "Deleted", description: "User removed" });
  };

  /**
   * Generate initials for avatar fallback
   */
  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("");

  /**
   * Handle search input
   * Resets pagination when searching
   */
  const handleSearch = (value: string) => {
    setSearch(value);
    setParams({
      q: value,
      offset: 0,
    });
  };

  /**
   * Handle column sorting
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
   * Handle pagination changes
   */
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams({
      offset: (page - 1) * limit,
    });
  };

  /**
   * Table column configuration
   */
  const columns: Column<User>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (u) => (
        <div className="flex items-center gap-3">
          {u.profile_picture_url ? (
            <img
              src={u.profile_picture_url}
              alt={u.name}
              className="h-8 w-8 rounded-full object-cover border"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
              {getInitials(u.name)}
            </div>
          )}

          <div>
            <p className="font-medium text-sm">{u.name}</p>
            <p className="text-xs text-muted-foreground">{u.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      sortable: true,
      render: (u) => (
        <span className="text-sm text-muted-foreground">{u.email}</span>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (u) => <StatusBadge status={u.role} />,
    },
    {
      key: "created_at",
      header: "Created",
      sortable: true,
    },
    {
      key: "actions",
      header: "",
      render: (u) => (
        <EditDeleteActions
          itemLabel="user"
          onEdit={() => {
            setEditUser(u);
            setEditOpen(true);
          }}
          onDelete={() => {
            setDeleteUserItem(u);
            setDeleteOpen(true);
          }}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Users"
        description="Manage users"
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search users..."
          />
        }
        actions={<UserFormDialog onSuccess={fetchUsers} />}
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
      <UserFormDialog
        editData={editUser}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
        onSuccess={fetchUsers}
      />

      {/* Delete Dialog */}
      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        itemLabel="user"
        itemName={deleteUserItem?.name}
        onDelete={async () => {
          if (!deleteUserItem) return;
          await handleDelete(deleteUserItem.id);
        }}
      />
    </div>
  );
}