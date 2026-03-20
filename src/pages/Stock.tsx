import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddStockMovementDialog } from "@/components/AddStockMovementDialog";
import { stockMovements as initialMovements } from "@/data/mock";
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
  const [data, setData] = useState<StockMovement[]>(initialMovements);

  const handleAdd = (movement: Omit<StockMovement, 'id' | 'date'>) => {
    const newMovement: StockMovement = {
      ...movement,
      id: `SM-${306 + data.length}`,
      date: new Date().toISOString().split('T')[0],
    };
    setData((prev) => [newMovement, ...prev]);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Stock Movements"
        description="Track stock transfers, intake, and dispatch"
        actions={<AddStockMovementDialog onAdd={handleAdd} />}
      />
      <DataTable data={data} columns={columns} />
    </div>
  );
}
