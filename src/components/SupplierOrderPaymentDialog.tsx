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
import { useSupplierOrderPayments } from "@/hooks/supplier_orders/useSupplierOrderPayments";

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
  const { data: accounts = [] } = useAccounts({ limit: 100 });
  const { paySupplierOrder } = usePaySupplierOrder();

  const [accountId, setAccountId] = useState<number | "">("");
  const [amount, setAmount] = useState<number | "">("");
  const [remaining, setRemaining] = useState(0);
  const [loading, setLoading] = useState(false);

  const {
    data: payments = [],
    refetch: refetchPayments,
  } = useSupplierOrderPayments(order?.id);

  /**
   * Recalculate remaining amount whenever order or payments change.
   */
  useEffect(() => {
    if (order) {
      const paid = payments.reduce(
        (sum, p) => sum + Number(p.amount),
        0
      );

      const remainingAmount = Number(order.total_amount) - paid;

      setRemaining(remainingAmount);
      setAmount("");
      setAccountId("");
    }
  }, [order, payments]);

  /**
   * Handle payment submission.
   */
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

      await refetchPayments();
      onSuccess?.();

      setAmount("");
    } catch (err: any) {
      toast.error(err.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  if (!order) return null;

  /**
   * Determine if order is fully paid.
   */
  const isFullyPaid = remaining <= 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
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
            <span
              className={`font-semibold ${
                isFullyPaid
                  ? "text-green-600"
                  : "text-yellow-600"
              }`}
            >
              {remaining}
            </span>
          </div>

          {/* 🔥 PAYMENT HISTORY */}
          <div className="space-y-2">
            <Label>Payment History</Label>

            <div className="border rounded-md max-h-52 overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted sticky top-0">
                  <tr>
                    <th className="text-left p-2">Date</th>
                    <th className="text-left p-2">Account</th>
                    <th className="text-right p-2">Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {payments.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="text-center p-4 text-muted-foreground"
                      >
                        No payments yet
                      </td>
                    </tr>
                  ) : (
                    payments.map((p) => (
                      <tr key={p.id} className="border-t">
                        <td className="p-2">
                          {new Date(
                            p.created_at
                          ).toLocaleDateString()}
                        </td>
                        <td className="p-2">
                          {p.accounts?.name || "-"}
                        </td>
                        <td className="p-2 text-right font-medium">
                          {p.amount}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 🔥 CONDITIONAL PAYMENT FORM */}
          {!isFullyPaid ? (
            <>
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
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) =>
                    setAmount(Number(e.target.value))
                  }
                />
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                >
                  Cancel
                </Button>

                <Button
                  onClick={handlePay}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Pay"}
                </Button>
              </div>
            </>
          ) : (
            /**
             * Display message when fully paid.
             */
            <div className="text-center text-green-600 font-medium pt-2">
              This order has been fully paid.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}