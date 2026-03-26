import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddUserDialog } from "@/components/AddUserDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { useUsers } from "@/hooks/users/useUsers";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@/api/users/_types";

export default function UsersPage() {
  const { data, deleteUser, fetchUsers } = useUsers();
  const { toast } = useToast();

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
          {/* 🔥 AVATAR */}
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
          onEdit={() =>
            toast({ title: "Edit", description: u.name })
          }
          onDelete={() => handleDelete(u.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Users"
        description="Manage users"
        actions={<AddUserDialog onSuccess={fetchUsers} />}
      />

      <DataTable data={data} columns={columns} />
    </div>
  );
}