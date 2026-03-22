import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { UnitFormDialog } from "@/components/UnitFormDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { units as initialUnits } from "@/data/mock";
import type { Unit } from "@/data/mock";
import { toast } from "sonner";

export default function UnitsPage() {
  const [data, setData] = useState<Unit[]>(initialUnits);
  const [editItem, setEditItem] = useState<Unit | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const handleAdd = (unit: Omit<Unit, 'id'>) => {
    const newUnit: Unit = { ...unit, id: `UNT-${String(data.length + 1).padStart(3, '0')}` };
    setData(prev => [newUnit, ...prev]);
  };

  const handleUpdate = (unit: Omit<Unit, 'id'>) => {
    if (!editItem) return;
    setData(prev => prev.map(u => u.id === editItem.id ? { ...unit, id: editItem.id } : u));
  };

  const handleDelete = (id: string) => {
    setData(prev => prev.filter(u => u.id !== id));
    toast.success("Unit deleted");
  };

  const columns: Column<Unit>[] = [
    { key: 'id', header: 'ID', render: (u) => <span className="font-mono text-xs text-muted-foreground">{u.id}</span> },
    { key: 'name', header: 'Name', render: (u) => <span className="font-medium text-foreground">{u.name}</span> },
    { key: 'abbreviation', header: 'Abbr', render: (u) => <span className="font-mono text-sm bg-muted px-2 py-0.5 rounded">{u.abbreviation}</span> },
    { key: 'type', header: 'Type', render: (u) => <span className="capitalize">{u.type}</span> },
    { key: 'description', header: 'Description' },
    {
      key: 'actions', header: '', className: 'w-24',
      render: (u) => <EditDeleteActions itemLabel="unit" onEdit={() => { setEditItem(u); setEditOpen(true); }} onDelete={() => handleDelete(u.id)} />,
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Units" description="Manage measurement units for items" actions={<UnitFormDialog onSubmit={handleAdd} />} />
      <DataTable data={data} columns={columns} />
      <UnitFormDialog onSubmit={handleUpdate} editData={editItem} open={editOpen} onOpenChange={setEditOpen} triggerButton={false} />
    </div>
  );
}
