import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import type { Unit } from "@/data/mock";

interface UnitFormDialogProps {
  onSubmit: (unit: Omit<Unit, 'id'>) => void;
  editData?: Unit | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerButton?: boolean;
}

export function UnitFormDialog({ onSubmit, editData, open: controlledOpen, onOpenChange, triggerButton = true }: UnitFormDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const [name, setName] = useState("");
  const [abbreviation, setAbbreviation] = useState("");
  const [type, setType] = useState<string>("quantity");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setAbbreviation(editData.abbreviation);
      setType(editData.type);
      setDescription(editData.description);
    } else {
      setName(""); setAbbreviation(""); setType("quantity"); setDescription("");
    }
  }, [editData, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !abbreviation) {
      toast.error("Please fill in all required fields");
      return;
    }
    onSubmit({ name, abbreviation, type: type as Unit['type'], description });
    toast.success(editData ? "Unit updated" : "Unit created");
    setOpen(false);
  };

  const dialog = (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>{editData ? "Edit Unit" : "Create New Unit"}</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Name *</Label>
            <Input placeholder="e.g. Kilogram" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Abbreviation *</Label>
            <Input placeholder="e.g. kg" value={abbreviation} onChange={(e) => setAbbreviation(e.target.value)} />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Type</Label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="quantity">Quantity</SelectItem>
              <SelectItem value="weight">Weight</SelectItem>
              <SelectItem value="length">Length</SelectItem>
              <SelectItem value="volume">Volume</SelectItem>
              <SelectItem value="area">Area</SelectItem>
            </SelectContent>
          </Select>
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
          <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />New Unit</Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}
