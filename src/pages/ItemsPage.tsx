import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { ItemFormDialog } from "@/components/ItemFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { items as initialItems, units as initialUnits } from "@/data/mock";
import type { Item, Unit } from "@/data/mock";
import { toast } from "sonner";

export default function ItemsPage() {
  const [data, setData] = useState<Item[]>(initialItems);
  const [unitsData] = useState<Unit[]>(initialUnits);
  const [editItem, setEditItem] = useState<Item | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const handleAdd = (item: Omit<Item, 'id'>) => {
    const newItem: Item = { ...item, id: `ITM-${String(data.length + 1).padStart(3, '0')}` };
    setData(prev => [newItem, ...prev]);
  };

  const handleUpdate = (item: Omit<Item, 'id'>) => {
    if (!editItem) return;
    setData(prev => prev.map(i => i.id === editItem.id ? { ...item, id: editItem.id } : i));
  };

  const handleDelete = (id: string) => {
    setData(prev => prev.filter(i => i.id !== id));
    toast.success("Item deleted");
  };

  const columns: Column<Item>[] = [
    { key: 'sku', header: 'SKU', render: (i) => <span className="font-mono text-xs text-muted-foreground">{i.sku}</span> },
    { key: 'name', header: 'Name', render: (i) => <span className="font-medium text-foreground">{i.name}</span> },
    { key: 'category', header: 'Category' },
    { key: 'unitName', header: 'Unit', render: (i) => <span className="text-sm">{i.unitName}</span> },
    { key: 'unitPrice', header: 'Price', className: 'text-right', render: (i) => <span className="tabular-nums">${i.unitPrice.toFixed(2)}</span> },
    { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} /> },
    {
      key: 'actions', header: '', className: 'w-24',
      render: (i) => <EditDeleteActions itemLabel="item" onEdit={() => { setEditItem(i); setEditOpen(true); }} onDelete={() => handleDelete(i.id)} />,
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Items" description="Manage product catalog linked to units" actions={<ItemFormDialog onSubmit={handleAdd} units={unitsData} />} />
      <DataTable data={data} columns={columns} />
      <ItemFormDialog onSubmit={handleUpdate} units={unitsData} editData={editItem} open={editOpen} onOpenChange={setEditOpen} triggerButton={false} />
    </div>
  );
}
