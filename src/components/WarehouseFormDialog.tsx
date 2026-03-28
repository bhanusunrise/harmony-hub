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

import type { Location } from "@/api/locations/_types";

interface WarehouseFormDialogProps {
  onSubmit: (warehouse: Omit<Location, "id" | "created_at">) => void;
  editData?: Location | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerButton?: boolean;
}

export function WarehouseFormDialog({
  onSubmit,
  editData,
  open: controlledOpen,
  onOpenChange,
  triggerButton = true,
}: WarehouseFormDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // 🔹 Fill form when editing
  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setDescription(editData.description || "");
    } else {
      setName("");
      setDescription("");
    }
  }, [editData, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name) {
      toast.error("Warehouse name is required");
      return;
    }

    onSubmit({
      name,
      description: description || undefined,
    });

    toast.success(editData ? "Warehouse updated" : "Warehouse created");
    setOpen(false);
  };

  const dialog = (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>
          {editData ? "Edit Warehouse" : "Create Warehouse"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 pt-2">

        <div className="space-y-2">
          <Label>Name *</Label>
          <Input
            placeholder="Warehouse name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Description</Label>
          <Input
            placeholder="Optional description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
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
            New Warehouse
          </Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}