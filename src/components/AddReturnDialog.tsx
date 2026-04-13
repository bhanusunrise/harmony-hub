"use client";

import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { useSales } from "@/hooks/billing/useSales";
import { useSale } from "@/hooks/billing/useSale";
import { useAccounts } from "@/hooks/accounts/useAccounts"; // 🔥

type ReturnItemInput = {
  item_id: number;
  stock_batch_id: number;
  quantity: number;
  unit_price: number;
  sale_item_id: number;
};

interface Props {
  onAdd: (data: any) => void;
}

export function AddReturnDialog({ onAdd }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedSaleId, setSelectedSaleId] =
    useState<number | null>(null);
  const [reason, setReason] = useState("");

  const [accountId, setAccountId] = useState<number | null>(null); // 🔥

  const { data: sales } = useSales();
  const { data: sale } = useSale(selectedSaleId || undefined);
  const { data: accounts } = useAccounts(); // 🔥

  const [items, setItems] = useState<ReturnItemInput[]>([]);

  const filteredSales = useMemo(() => {
    if (!query) return [];
    return sales.filter((s) =>
      String(s.id).includes(query)
    );
  }, [query, sales]);

  const handleSelectSale = (id: number) => {
    setSelectedSaleId(id);
    setItems([]);
  };

  const handleQtyChange = (saleItem: any, qty: number) => {
    if (qty <= 0) return;

    if (qty > saleItem.quantity) {
      alert("Cannot return more than sold quantity");
      return;
    }

    setItems((prev) => {
      const existing = prev.find(
        (i) => i.sale_item_id === saleItem.id
      );

      if (existing) {
        return prev.map((i) =>
          i.sale_item_id === saleItem.id
            ? { ...i, quantity: qty }
            : i
        );
      }

      return [
        ...prev,
        {
          item_id: saleItem.stock_batches?.items?.id,
          stock_batch_id: saleItem.stock_batch_id,
          quantity: qty,
          unit_price:
            saleItem.stock_batches?.selling_price,
          sale_item_id: saleItem.id,
        },
      ];
    });
  };

  const removeItem = (sale_item_id: number) => {
    setItems((prev) =>
      prev.filter((i) => i.sale_item_id !== sale_item_id)
    );
  };

  const handleSubmit = () => {
    if (!sale || items.length === 0) {
      alert("Please select items");
      return;
    }

    if (!reason.trim()) {
      alert("Please enter a reason");
      return;
    }

    if (!accountId) {
      alert("Please select refund account");
      return;
    }

    onAdd({
      reference_type: "sale",
      reference_id: sale.id,
      customer_name: sale.customer_name,
      reason,
      account_id: accountId, // 🔥 IMPORTANT
      items,
    });

    setOpen(false);
    setQuery("");
    setSelectedSaleId(null);
    setItems([]);
    setReason("");
    setAccountId(null);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Add Return
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl space-y-4">
          <DialogHeader>
            <DialogTitle>Create Return</DialogTitle>
          </DialogHeader>

          {!selectedSaleId && (
            <div>
              <Input
                placeholder="Type Bill ID..."
                value={query}
                onChange={(e) =>
                  setQuery(e.target.value)
                }
              />
              {filteredSales.map((s) => (
                <div
                  key={s.id}
                  onClick={() => handleSelectSale(s.id)}
                >
                  Bill #{s.id}
                </div>
              ))}
            </div>
          )}

          {selectedSaleId && sale && (
            <div className="space-y-4">
              {/* 🔥 ACCOUNT SELECT */}
              <select
                className="border p-2 rounded w-full"
                value={accountId || ""}
                onChange={(e) =>
                  setAccountId(Number(e.target.value))
                }
              >
                <option value="">Select Account</option>
                {accounts?.map((acc: any) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name}
                  </option>
                ))}
              </select>

              <Textarea
                placeholder="Reason"
                value={reason}
                onChange={(e) =>
                  setReason(e.target.value)
                }
              />

              {sale.sale_items?.map((si: any) => (
                <div key={si.id}>
                  {si.stock_batches?.items?.name}
                  <Input
                    type="number"
                    onChange={(e) =>
                      handleQtyChange(
                        si,
                        Number(e.target.value)
                      )
                    }
                  />
                </div>
              ))}

              <Button onClick={handleSubmit}>
                Submit Return
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}