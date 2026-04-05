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
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import type { Account } from "@/api/accounts/_types";

interface AccountFormDialogProps {
  onSubmit: (account: Omit<Account, "id" | "created_at">) => void;
  editData?: Account | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerButton?: boolean;
}

export function AccountFormDialog({
  onSubmit,
  editData,
  open: controlledOpen,
  onOpenChange,
  triggerButton = true,
}: AccountFormDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const [name, setName] = useState("");
  const [type, setType] = useState<"cash" | "bank" | "wallet">("cash");

  // 🔹 Fill form when editing
  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setType(editData.type);
    } else {
      setName("");
      setType("cash");
    }
  }, [editData, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !type) {
      toast.error("Please fill in all required fields");
      return;
    }

    onSubmit({
      name,
      type,
    });

    toast.success(editData ? "Account updated" : "Account created");
    setOpen(false);
  };

  const dialog = (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>
          {editData ? "Edit Account" : "Create New Account"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <div className="space-y-2">
          <Label>Name *</Label>
          <Input
            placeholder="e.g. Main Cash, HNB Bank"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Type *</Label>
          <Select value={type} onValueChange={(v: any) => setType(v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select account type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cash">Cash</SelectItem>
              <SelectItem value="bank">Bank</SelectItem>
              <SelectItem value="wallet">Wallet</SelectItem>
            </SelectContent>
          </Select>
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
            New Account
          </Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}