import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { stockMovements } from "@/data/mock";
import { Plus } from "lucide-react";
import type { StockMovement } from "@/data/mock";

const columns: Column<StockMovement>[] = [
  { key: 'id', header: 'ID', render: (s) => <span className="font-medium text-foreground">{s.id}</span> },
  { key: 'itemName', header: 'Item' },
  { key: 'sku', header: 'SKU', render: (s) => <span className="font-mono text-xs text-muted-foreground">{s.sku}</span> },
  { key: 'type', header: 'Type', render: (s) => <StatusBadge status={s.type} /> },
  { key: 'quantity', header: 'Qty', className: 'text-right', render: (s) => <span className="tabular-nums">{s.quantity}</span> },
  { key: 'from', header: 'From' },
  { key: 'to', header: 'To' },
  { key: 'date', header: 'Date' },
  { key: 'performedBy', header: 'Performed By' },
];

export default function Stock() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Stock Movements"
        description="Track stock transfers, intake, and dispatch"
        actions={<Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Record Movement</Button>}
      />
      <DataTable data={stockMovements} columns={columns} />
    </div>
  );
}
