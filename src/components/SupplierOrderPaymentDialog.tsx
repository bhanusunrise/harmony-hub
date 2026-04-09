"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

import { useAccounts } from "@/hooks/accounts/useAccounts";
import { usePaySupplierOrder } from "@/hooks/supplier_orders/usePaySupplierOrder";

import type { SupplierOrder } from "@/api/supplier_orders/_types";

interface Props {
  order: SupplierOrder | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function SupplierOrderPaymentDialog({
  order,
  open,
  onOpenChange,
  onSuccess,
}: Props) {
  const { data: accounts } = useAccounts({ limit: 100 });
  const { paySupplierOrder } = usePaySupplierOrder();

  const [accountId, setAccountId] = useState<number | "">("");
  const [amount, setAmount] = useState<number | "">("");
  const [remaining, setRemaining] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (order) {
      setRemaining(order.total_amount || 0);
      setAmount("");
    }
  }, [order]);

  const handlePay = async () => {
    if (!accountId || !amount) {
      toast.error("Fill all required fields");
      return;
    }

    try {
      setLoading(true);

      await paySupplierOrder(order!.id, {
        account_id: Number(accountId),
        amount: Number(amount),
      });

      toast.success("Payment recorded");
      onOpenChange(false);
      onSuccess?.();
    } catch (err: any) {
      toast.error(err.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  if (!order) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Pay Order #{order.id}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* Total */}
          <div className="text-sm">
            Total:{" "}
            <span className="font-semibold">
              {order.total_amount}
            </span>
          </div>

          {/* Remaining */}
          <div className="text-sm">
            Remaining:{" "}
            <span className="font-semibold text-yellow-600">
              {remaining}
            </span>
          </div>

          {/* Account */}
          <div className="space-y-2">
            <Label>Account *</Label>
            <select
              className="w-full border rounded px-3 py-2"
              value={accountId}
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

          {/* Amount */}
          <div className="space-y-2">
            <Label>Amount *</Label>
            <Input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>

            <Button onClick={handlePay} disabled={loading}>
              {loading ? "Processing..." : "Pay"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}