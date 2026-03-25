import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddOrderDialog } from "@/components/AddOrderDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { orders as initialOrders } from "@/data/mock";
import type { Order } from "@/data/mock";
import { useToast } from "@/hooks/use-toast";

export default function Orders() {
  const [data, setData] = useState<Order[]>(initialOrders);
  const { toast } = useToast();

  const handleAdd = (order: Omit<Order, 'id' | 'date'>) => {
    const newOrder: Order = {
      ...order,
      id: `ORD-${1048 + data.length}`,
      date: new Date().toISOString().split('T')[0],
    };
    setData((prev) => [newOrder, ...prev]);
  };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((o) => o.id !== id));
    toast({ title: "Order Deleted", description: `${id} has been removed` });
  };

  const columns: Column<Order>[] = [
    { key: 'id', header: 'Order ID', render: (o) => <span className="font-medium text-foreground">{o.id}</span> },
    { key: 'supplier', header: 'Supplier' },
    { key: 'date', header: 'Date' },
    { key: 'items', header: 'Items', className: 'text-right' },
    { key: 'total', header: 'Total', className: 'text-right', render: (o) => <span className="tabular-nums">${o.total.toLocaleString()}</span> },
    { key: 'expectedDelivery', header: 'Expected Delivery' },
    { key: 'status', header: 'Status', render: (o) => <StatusBadge status={o.status} /> },
    {
      key: 'actions', header: '', render: (o) => (
        <EditDeleteActions
          itemLabel="order"
          onEdit={() => toast({ title: "Edit Order", description: `Editing ${o.id}` })}
          onDelete={() => handleDelete(o.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Supplier Orders"
        description="Manage and track orders from suppliers"
        actions={<AddOrderDialog onAdd={handleAdd} />}
      />
      <DataTable data={data} columns={columns} />
    </div>
  );
}
