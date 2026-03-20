import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { users } from "@/data/mock";
import { Plus } from "lucide-react";
import type { User } from "@/data/mock";

const columns: Column<User>[] = [
  { key: 'name', header: 'Name', render: (u) => (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
        {u.name.split(' ').map(n => n[0]).join('')}
      </div>
      <div>
        <p className="font-medium text-foreground text-sm">{u.name}</p>
        <p className="text-xs text-muted-foreground">{u.email}</p>
      </div>
    </div>
  )},
  { key: 'role', header: 'Role', render: (u) => <StatusBadge status={u.role} /> },
  { key: 'department', header: 'Department' },
  { key: 'status', header: 'Status', render: (u) => <StatusBadge status={u.status} /> },
  { key: 'lastActive', header: 'Last Active' },
];

export default function UsersPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Users"
        description="Manage team members and access"
        actions={<Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Add User</Button>}
      />
      <DataTable data={users} columns={columns} />
    </div>
  );
}
