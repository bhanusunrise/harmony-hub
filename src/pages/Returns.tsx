import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { returns } from "@/data/mock";
import { Plus } from "lucide-react";
import type { Return } from "@/data/mock";

const columns: Column<Return>[] = [
  { key: 'id', header: 'Return ID', render: (r) => <span className="font-medium text-foreground">{r.id}</span> },
  { key: 'orderId', header: 'Order Ref' },
  { key: 'customer', header: 'Customer' },
  { key: 'item', header: 'Item' },
  { key: 'reason', header: 'Reason' },
  { key: 'amount', header: 'Amount', className: 'text-right', render: (r) => <span className="tabular-nums">${r.amount.toFixed(2)}</span> },
  { key: 'date', header: 'Date' },
  { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
];

export default function Returns() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Returns"
        description="Process and track product returns"
        actions={<Button size="sm"><Plus className="h-4 w-4 mr-1.5" />New Return</Button>}
      />
      <DataTable data={returns} columns={columns} />
    </div>
  );
}
