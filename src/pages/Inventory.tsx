import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddInventoryDialog } from "@/components/AddInventoryDialog";
import { inventoryItems as initialItems } from "@/data/mock";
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
  const [data, setData] = useState<InventoryItem[]>(initialItems);

  const handleAdd = (item: Omit<InventoryItem, 'id' | 'status'>) => {
    const status: InventoryItem['status'] = item.quantity === 0 ? 'out-of-stock' : item.quantity <= item.minStock ? 'low-stock' : 'in-stock';
    const newItem: InventoryItem = {
      ...item,
      id: `INV-${String(data.length + 1).padStart(3, '0')}`,
      status,
    };
    setData((prev) => [newItem, ...prev]);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Inventory"
        description="Track all items across warehouses"
        actions={<AddInventoryDialog onAdd={handleAdd} />}
      />
      <DataTable data={data} columns={columns} />
    </div>
  );
}
