import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { orders } from "@/data/mock";
import { Plus } from "lucide-react";
import type { Order } from "@/data/mock";

const columns: Column<Order>[] = [
  { key: 'id', header: 'Order ID', render: (o) => <span className="font-medium text-foreground">{o.id}</span> },
  { key: 'supplier', header: 'Supplier' },
  { key: 'date', header: 'Date' },
  { key: 'items', header: 'Items', className: 'text-right' },
  { key: 'total', header: 'Total', className: 'text-right', render: (o) => <span className="tabular-nums">${o.total.toLocaleString()}</span> },
  { key: 'expectedDelivery', header: 'Expected Delivery' },
  { key: 'status', header: 'Status', render: (o) => <StatusBadge status={o.status} /> },
];

export default function Orders() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Supplier Orders"
        description="Manage and track orders from suppliers"
        actions={<Button size="sm"><Plus className="h-4 w-4 mr-1.5" />New Order</Button>}
      />
      <DataTable data={orders} columns={columns} />
    </div>
  );
}
