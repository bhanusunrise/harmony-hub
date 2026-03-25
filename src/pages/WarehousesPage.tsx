import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export interface Warehouse {
  id: string;
  name: string;
  code: string;
  location: string;
  capacity: number;
  used: number;
  manager: string;
  status: "active" | "inactive" | "maintenance";
}

const initialWarehouses: Warehouse[] = [
  { id: "WH-001", name: "Warehouse A", code: "WH-A", location: "123 Industrial Ave, Building 1", capacity: 5000, used: 3200, manager: "Marcus Chen", status: "active" },
  { id: "WH-002", name: "Warehouse B", code: "WH-B", location: "456 Commerce Blvd, Unit 5", capacity: 3000, used: 2100, manager: "Rita Patel", status: "active" },
  { id: "WH-003", name: "Warehouse C", code: "WH-C", location: "789 Logistics Park, Dock 3", capacity: 8000, used: 6400, manager: "James Okoro", status: "active" },
  { id: "WH-004", name: "Warehouse D", code: "WH-D", location: "321 Harbor Rd, Bay 2", capacity: 2000, used: 850, manager: "Sarah Lindqvist", status: "maintenance" },
];

export default function WarehousesPage() {
  const [data, setData] = useState<Warehouse[]>(initialWarehouses);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState("");
  const [manager, setManager] = useState("");
  const [status, setStatus] = useState<Warehouse["status"]>("active");
  const { toast } = useToast();

  const handleAdd = () => {
    if (!name || !code || !location) {
      toast({ title: "Error", description: "Please fill required fields", variant: "destructive" });
      return;
    }
    const newWarehouse: Warehouse = {
      id: `WH-${String(data.length + 1).padStart(3, "0")}`,
      name, code, location,
      capacity: parseInt(capacity) || 1000,
      used: 0, manager, status,
    };
    setData((prev) => [newWarehouse, ...prev]);
    setOpen(false);
    setName(""); setCode(""); setLocation(""); setCapacity(""); setManager("");
    toast({ title: "Warehouse Added", description: `${name} has been created` });
  };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((w) => w.id !== id));
    toast({ title: "Warehouse Deleted", description: `${id} has been removed` });
  };

  const columns: Column<Warehouse>[] = [
    { key: "id", header: "ID", render: (w) => <span className="font-medium text-foreground">{w.id}</span> },
    { key: "name", header: "Name" },
    { key: "code", header: "Code", render: (w) => <span className="font-mono text-xs text-muted-foreground">{w.code}</span> },
    { key: "location", header: "Location" },
    {
      key: "capacity", header: "Capacity", className: "text-right",
      render: (w) => (
        <div className="text-right">
          <span className="tabular-nums font-semibold">{w.used.toLocaleString()}</span>
          <span className="text-muted-foreground"> / {w.capacity.toLocaleString()}</span>
        </div>
      ),
    },
    { key: "manager", header: "Manager" },
    { key: "status", header: "Status", render: (w) => <StatusBadge status={w.status} /> },
    {
      key: "actions", header: "", render: (w) => (
        <EditDeleteActions
          itemLabel="warehouse"
          onEdit={() => toast({ title: "Edit Warehouse", description: `Editing ${w.name}` })}
          onDelete={() => handleDelete(w.id)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Warehouses"
        description="Manage warehouse locations and capacity"
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> Add Warehouse</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Add Warehouse</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2"><Label>Name *</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Warehouse E" /></div>
                  <div className="space-y-2"><Label>Code *</Label><Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="WH-E" /></div>
                </div>
                <div className="space-y-2"><Label>Location *</Label><Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Address" /></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2"><Label>Capacity (units)</Label><Input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="5000" /></div>
                  <div className="space-y-2"><Label>Manager</Label><Input value={manager} onChange={(e) => setManager(e.target.value)} placeholder="Manager name" /></div>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={status} onValueChange={(v) => setStatus(v as Warehouse["status"])}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                  <Button onClick={handleAdd}>Add Warehouse</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        }
      />
      <DataTable data={data} columns={columns} />
    </div>
  );
}
