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
import { useSupplierReturnTransactions } from "@/hooks/supplier_returns/useSupplierReturnTransactions";
import { getSupplierReturnTransactionsApi } from "@/api/supplier_returns/supplier_returns";

import type { SupplierReturn } from "@/api/supplier_returns/_types";

interface Props {
  returnItem: SupplierReturn | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function SupplierReturnRefundDialog({
  returnItem,
  open,
  onOpenChange,
  onSuccess,
}: Props) {
  const { data: accounts = [] } = useAccounts({ limit: 100 });

  const [accountId, setAccountId] = useState<number | "">("");
  const [amount, setAmount] = useState<number | "">("");
  const [remaining, setRemaining] = useState(0);
  const [loading, setLoading] = useState(false);

  const {
    data: transactions = [],
    refetch,
  } = useSupplierReturnTransactions(returnItem?.id);

  // 🔥 calculate remaining
  useEffect(() => {
    if (returnItem) {
      const received = transactions.reduce(
        (sum, t) => sum + Number(t.amount),
        0
      );

      const total = returnItem.total_amount || 0;
      const rem = total - received;

      setRemaining(rem);
      setAmount("");
      setAccountId("");
    }
  }, [returnItem, transactions]);

  const handleRefund = async () => {
    if (!accountId || !amount) {
      toast.error("Fill all required fields");
      return;
    }

    if (Number(amount) > remaining) {
      toast.error("Amount exceeds remaining");
      return;
    }

    try {
      setLoading(true);

      // 🔥 DIRECT API CALL (same as pattern)
      await fetch(`/supplier-returns/${returnItem!.id}/refund`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          account_id: Number(accountId),
          amount: Number(amount),
        }),
      });

      toast.success("Refund recorded");

      await refetch();
      onSuccess?.();

      setAmount("");
    } catch (err: any) {
      toast.error("Refund failed");
    } finally {
      setLoading(false);
    }
  };

  if (!returnItem) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Refund Supplier Return #{returnItem.id}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* Total */}
          <div className="text-sm">
            Total:{" "}
            <span className="font-semibold">
              {returnItem.total_amount}
            </span>
          </div>

          {/* Remaining */}
          <div className="text-sm">
            Remaining:{" "}
            <span className="font-semibold text-yellow-600">
              {remaining}
            </span>
          </div>

          {/* 🔥 HISTORY */}
          <div className="space-y-2">
            <Label>Refund History</Label>

            <div className="border rounded-md max-h-52 overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted sticky top-0">
                  <tr>
                    <th className="p-2 text-left">Date</th>
                    <th className="p-2 text-left">Account</th>
                    <th className="p-2 text-right">Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="text-center p-4 text-muted-foreground"
                      >
                        No refunds yet
                      </td>
                    </tr>
                  ) : (
                    transactions.map((t) => (
                      <tr key={t.id} className="border-t">
                        <td className="p-2">
                          {new Date(
                            t.created_at
                          ).toLocaleDateString()}
                        </td>
                        <td className="p-2">
                          {t.accounts?.name || "-"}
                        </td>
                        <td className="p-2 text-right">
                          {t.amount}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Account */}
          <div className="space-y-2">
            <Label>Account *</Label>
            <select
              className="w-full border rounded px-3 py-2"
              value={accountId}
              onChange={(e) =>
                setAccountId(Number(e.target.value))
              }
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
              value={amount}
              onChange={(e) =>
                setAmount(Number(e.target.value))
              }
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>

            <Button
              onClick={handleRefund}
              disabled={loading || remaining <= 0}
            >
              {loading ? "Processing..." : "Refund"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}