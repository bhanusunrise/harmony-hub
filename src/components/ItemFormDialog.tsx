import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { useUnits } from "@/hooks/units/useUnits";

import type { Item } from "@/api/items/_types";

interface ItemFormDialogProps {
  onSubmit: (item: Omit<Item, "id" | "created_at" | "units">) => void;
  editData?: Item | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerButton?: boolean;
}

export function ItemFormDialog({
  onSubmit,
  editData,
  open: controlledOpen,
  onOpenChange,
  triggerButton = true,
}: ItemFormDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [unit_id, setUnitId] = useState<number | "">("");

  // 🔹 Load units
  const { data: units } = useUnits({ limit: 100 });

  // 🔹 Fill form when editing
  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setCategory(editData.category);
      setUnitId(editData.unit_id);
    } else {
      setName("");
      setCategory("");
      setUnitId("");
    }
  }, [editData, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !category || !unit_id) {
      toast.error("Please fill all required fields");
      return;
    }

    onSubmit({
      name,
      category,
      unit_id: Number(unit_id),
      status: ""
    });

    toast.success(editData ? "Item updated" : "Item created");
    setOpen(false);
  };

  const dialog = (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>
          {editData ? "Edit Item" : "Create New Item"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 pt-2">

        <div className="space-y-2">
          <Label>Name *</Label>
          <Input
            placeholder="Item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Category *</Label>
          <Input
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Unit *</Label>
          <select
            className="w-full border rounded px-3 py-2 text-sm"
            value={unit_id}
            onChange={(e) => setUnitId(Number(e.target.value))}
          >
            <option value="">Select unit</option>
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.abbravation})
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>

          <Button type="submit">
            {editData ? "Update" : "Create"}
          </Button>
        </div>
      </form>
    </DialogContent>
  );

  if (triggerButton) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1.5" />
            New Item
          </Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}