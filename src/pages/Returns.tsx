import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddReturnDialog } from "@/components/AddReturnDialog";
import { returns as initialReturns } from "@/data/mock";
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
  const [data, setData] = useState<Return[]>(initialReturns);

  const handleAdd = (ret: Omit<Return, 'id' | 'status' | 'date'>) => {
    const newReturn: Return = {
      ...ret,
      id: `RET-${85 + data.length}`,
      status: 'requested',
      date: new Date().toISOString().split('T')[0],
    };
    setData((prev) => [newReturn, ...prev]);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Returns"
        description="Process and track product returns"
        actions={<AddReturnDialog onAdd={handleAdd} />}
      />
      <DataTable data={data} columns={columns} />
    </div>
  );
}
