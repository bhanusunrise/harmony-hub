"use client";

import { useState } from "react";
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

import { useAccounts } from "@/hooks/accounts/useAccounts";

import type { Transaction } from "@/api/transactions/_types";

interface TransactionFormDialogProps {
  onSubmit: (
    payload: Omit<
      Transaction,
      "id" | "created_at" | "from_account" | "to_account"
    >
  ) => void;
}

export function TransactionFormDialog({
  onSubmit,
}: TransactionFormDialogProps) {
  const [open, setOpen] = useState(false);

  const [type, setType] = useState<"cash_in" | "cash_out">("cash_in");
  const [account_id, setAccountId] = useState<number | "">("");
  const [amount, setAmount] = useState<number | "">("");
  const [description, setDescription] = useState("");

  // 🔹 Load accounts
  const { data: accounts } = useAccounts({ limit: 100 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!account_id || !amount) {
      toast.error("Please fill all required fields");
      return;
    }

    const payload =
      type === "cash_in"
        ? {
            to_account_id: Number(account_id),
            amount: Number(amount),
            type,
            description,
          }
        : {
            from_account_id: Number(account_id),
            amount: Number(amount),
            type,
            description,
          };

    onSubmit(payload);

    toast.success("Transaction created");

    // reset
    setAccountId("");
    setAmount("");
    setDescription("");
    setType("cash_in");

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-1.5" />
          New Transaction
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Transaction</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* 🔹 TYPE */}
          <div className="space-y-2">
            <Label>Type *</Label>
            <select
              className="w-full border rounded px-3 py-2 text-sm"
              value={type}
              onChange={(e) =>
                setType(e.target.value as "cash_in" | "cash_out")
              }
            >
              <option value="cash_in">Cash In</option>
              <option value="cash_out">Cash Out</option>
            </select>
          </div>

          {/* 🔹 ACCOUNT */}
          <div className="space-y-2">
            <Label>Account *</Label>
            <select
              className="w-full border rounded px-3 py-2 text-sm"
              value={account_id}
              onChange={(e) => setAccountId(Number(e.target.value))}
            >
              <option value="">Select account</option>
              {accounts.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.type})
                </option>
              ))}
            </select>
          </div>

          {/* 🔹 AMOUNT */}
          <div className="space-y-2">
            <Label>Amount *</Label>
            <Input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>

          {/* 🔹 DESCRIPTION */}
          <div className="space-y-2">
            <Label>Description</Label>
            <Input
              placeholder="Optional note"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* 🔹 ACTIONS */}
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button type="submit">Create</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}