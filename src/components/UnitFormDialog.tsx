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

import type { Unit } from "@/api/units/_types";

interface UnitFormDialogProps {
  onSubmit: (unit: Omit<Unit, "id" | "created_at">) => void;
  editData?: Unit | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerButton?: boolean;
}

export function UnitFormDialog({
  onSubmit,
  editData,
  open: controlledOpen,
  onOpenChange,
  triggerButton = true,
}: UnitFormDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const [name, setName] = useState("");
  const [abbravation, setAbbravation] = useState("");
  const [description, setDescription] = useState("");

  // 🔹 Fill form when editing
  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setAbbravation(editData.abbravation);
      setDescription(editData.description || "");
    } else {
      setName("");
      setAbbravation("");
      setDescription("");
    }
  }, [editData, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !abbravation) {
      toast.error("Please fill in all required fields");
      return;
    }

    onSubmit({
      name,
      abbravation,
      description,
    });

    toast.success(editData ? "Unit updated" : "Unit created");
    setOpen(false);
  };

  const dialog = (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>
          {editData ? "Edit Unit" : "Create New Unit"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Name *</Label>
            <Input
              placeholder="e.g. Kilogram"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Abbreviation *</Label>
            <Input
              placeholder="e.g. kg"
              value={abbravation}
              onChange={(e) => setAbbravation(e.target.value)}
            />
          </div>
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
            New Unit
          </Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}