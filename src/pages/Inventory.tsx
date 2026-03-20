import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { inventoryItems } from "@/data/mock";
import { Plus } from "lucide-react";
import type { InventoryItem } from "@/data/mock";

const columns: Column<InventoryItem>[] = [
  { key: 'sku', header: 'SKU', render: (i) => <span className="font-mono text-xs text-muted-foreground">{i.sku}</span> },
  { key: 'name', header: 'Item Name', render: (i) => <span className="font-medium text-foreground">{i.name}</span> },
  { key: 'category', header: 'Category' },
  { key: 'quantity', header: 'Qty', className: 'text-right', render: (i) => <span className="tabular-nums">{i.quantity.toLocaleString()}</span> },
  { key: 'minStock', header: 'Min Stock', className: 'text-right' },
  { key: 'location', header: 'Location' },
  { key: 'unitPrice', header: 'Unit Price', className: 'text-right', render: (i) => <span className="tabular-nums">${i.unitPrice.toFixed(2)}</span> },
  { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} /> },
];

export default function Inventory() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Inventory"
        description="Track all items across warehouses"
        actions={<Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Add Item</Button>}
      />
      <DataTable data={inventoryItems} columns={columns} />
    </div>
  );
}
