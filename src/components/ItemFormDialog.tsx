import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import type { Item, Unit } from "@/data/mock";

interface ItemFormDialogProps {
  onSubmit: (item: Omit<Item, 'id'>) => void;
  units: Unit[];
  editData?: Item | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerButton?: boolean;
}

export function ItemFormDialog({ onSubmit, units, editData, open: controlledOpen, onOpenChange, triggerButton = true }: ItemFormDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");
  const [unitId, setUnitId] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<string>("active");

  useEffect(() => {
    if (editData) {
      setName(editData.name); setSku(editData.sku); setCategory(editData.category);
      setUnitId(editData.unitId); setUnitPrice(String(editData.unitPrice));
      setDescription(editData.description); setStatus(editData.status);
    } else {
      setName(""); setSku(""); setCategory(""); setUnitId(""); setUnitPrice(""); setDescription(""); setStatus("active");
    }
  }, [editData, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !sku || !category || !unitId || !unitPrice) {
      toast.error("Please fill in all required fields");
      return;
    }
    const selectedUnit = units.find(u => u.id === unitId);
    onSubmit({
      name, sku, category, unitId,
      unitName: selectedUnit?.name ?? '',
      unitPrice: parseFloat(unitPrice),
      description,
      status: status as Item['status'],
    });
    toast.success(editData ? "Item updated" : "Item created");
    setOpen(false);
  };

  const dialog = (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{editData ? "Edit Item" : "Create New Item"}</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Name *</Label>
            <Input placeholder="e.g. Cordless Drill" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>SKU *</Label>
            <Input placeholder="e.g. BOS-CD18V" value={sku} onChange={(e) => setSku(e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Category *</Label>
            <Input placeholder="e.g. Power Tools" value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Unit *</Label>
            <Select value={unitId} onValueChange={setUnitId}>
              <SelectTrigger><SelectValue placeholder="Select unit" /></SelectTrigger>
              <SelectContent>
                {units.map(u => (
                  <SelectItem key={u.id} value={u.id}>{u.name} ({u.abbreviation})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Unit Price ($) *</Label>
            <Input type="number" min="0" step="0.01" placeholder="0.00" value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-2">
          <Label>Description</Label>
          <Input placeholder="Optional description" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button type="submit">{editData ? "Update" : "Create"}</Button>
        </div>
      </form>
    </DialogContent>
  );

  if (triggerButton) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />New Item</Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}
