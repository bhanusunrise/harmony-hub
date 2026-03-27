import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { UserFormDialog } from "@/components/UserFormDialog";

import { useUsers } from "@/hooks/users/useUsers";
import { useToast } from "@/hooks/use-toast";

import type { User } from "@/api/users/_types";
import { DeleteDialog } from "@/components/DeleteDialog";

export default function UsersPage() {
  const { data, deleteUser, fetchUsers } = useUsers();
  const { toast } = useToast();

  const [editUser, setEditUser] = useState<User | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const [deleteUserItem, setDeleteUserItem] = useState<User | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleDelete = async (id: number) => {
    await deleteUser(id);
    toast({ title: "Deleted", description: "User removed" });
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("");

  const columns: Column<User>[] = [
    {
      key: "name",
      header: "Name",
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
      key: "role",
      header: "Role",
      render: (u) => <StatusBadge status={u.role} />,
    },
    {
      key: "created_at",
      header: "Created",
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
        actions={<UserFormDialog onSuccess={fetchUsers} />}
      />

      <DataTable data={data} columns={columns} />

      <UserFormDialog
        editData={editUser}
        open={editOpen}
        onOpenChange={setEditOpen}
        triggerButton={false}
        onSuccess={fetchUsers}
      />

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        itemLabel="user"
        itemName={deleteUserItem?.name}
        onDelete={async () => {
          if (!deleteUserItem) return;
            await deleteUser(deleteUserItem.id);
          }}
      />
    </div>
  );
}