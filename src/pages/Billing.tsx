import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { invoices } from "@/data/mock";
import { Plus } from "lucide-react";
import type { Invoice } from "@/data/mock";

const columns: Column<Invoice>[] = [
  { key: 'id', header: 'Invoice', render: (i) => <span className="font-medium text-foreground">{i.id}</span> },
  { key: 'customer', header: 'Customer' },
  { key: 'items', header: 'Items', className: 'text-right' },
  { key: 'total', header: 'Amount', className: 'text-right', render: (i) => <span className="tabular-nums">${i.total.toLocaleString()}</span> },
  { key: 'issueDate', header: 'Issue Date' },
  { key: 'dueDate', header: 'Due Date' },
  { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} /> },
];

export default function Billing() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Billing"
        description="Manage invoices and payments"
        actions={<Button size="sm"><Plus className="h-4 w-4 mr-1.5" />New Invoice</Button>}
      />
      <DataTable data={invoices} columns={columns} />
    </div>
  );
}
