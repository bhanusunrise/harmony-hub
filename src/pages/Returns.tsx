import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddReturnDialog } from "@/components/AddReturnDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { returns as initialReturns } from "@/data/mock";
import type { Return } from "@/data/mock";
import { useToast } from "@/hooks/use-toast";

export default function Returns() {
  const [data, setData] = useState<Return[]>(initialReturns);
  const { toast } = useToast();

  const handleAdd = (ret: Omit<Return, 'id' | 'status' | 'date'>) => {
    const newReturn: Return = {
      ...ret,
      id: `RET-${85 + data.length}`,
      status: 'requested',
      date: new Date().toISOString().split('T')[0],
    };
    setData((prev) => [newReturn, ...prev]);
  };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((r) => r.id !== id));
    toast({ title: "Return Deleted", description: `${id} has been removed` });
  };

  const columns: Column<Return>[] = [
    { key: 'id', header: 'Return ID', render: (r) => <span className="font-medium text-foreground">{r.id}</span> },
    { key: 'orderId', header: 'Order Ref' },
    { key: 'customer', header: 'Customer' },
    { key: 'item', header: 'Item' },
    { key: 'reason', header: 'Reason' },
    { key: 'amount', header: 'Amount', className: 'text-right', render: (r) => <span className="tabular-nums">${r.amount.toFixed(2)}</span> },
    { key: 'date', header: 'Date' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions', header: '', render: (r) => (
        <EditDeleteActions
          itemLabel="return"
          onEdit={() => toast({ title: "Edit Return", description: `Editing ${r.id}` })}
          onDelete={() => handleDelete(r.id)}
        />
      ),
    },
  ];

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
