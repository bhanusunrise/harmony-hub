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

  // 🔹 search input
  const [query, setQuery] = useState("");

  // 🔹 selected sale
  const [selectedSaleId, setSelectedSaleId] =
    useState<number | null>(null);

  // 🔹 return reason
  const [reason, setReason] = useState("");

  // 🔹 hooks
  const { data: sales } = useSales();
  const { data: sale, loading: saleLoading } = useSale(
    selectedSaleId || undefined
  );

  // 🔹 selected items
  const [items, setItems] = useState<ReturnItemInput[]>([]);

  // 🔹 filter bills
  const filteredSales = useMemo(() => {
    if (!query) return [];
    return sales.filter((s) =>
      String(s.id).includes(query)
    );
  }, [query, sales]);

  // 🔹 select bill
  const handleSelectSale = (id: number) => {
    setSelectedSaleId(id);
    setItems([]);
  };

  // 🔹 quantity change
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

  // 🔹 remove item
  const removeItem = (sale_item_id: number) => {
    setItems((prev) =>
      prev.filter((i) => i.sale_item_id !== sale_item_id)
    );
  };

  // 🔹 submit
 // ONLY UPDATED PART

// 🔹 submit
const handleSubmit = () => {
  if (!sale || items.length === 0) {
    alert("Please select items");
    return;
  }

  if (!reason.trim()) {
    alert("Please enter a reason");
    return;
  }

  onAdd({
    reference_type: "sale",
    reference_id: sale.id,
    customer_name: sale.customer_name,
    reason,
    items,
  });

  setOpen(false);
  setQuery("");
  setSelectedSaleId(null);
  setItems([]);
  setReason("");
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

          {/* 🔹 BILL SEARCH */}
          {!selectedSaleId && (
            <div className="space-y-2">
              <Input
                placeholder="Type Bill ID..."
                value={query}
                onChange={(e) =>
                  setQuery(e.target.value)
                }
              />

              <div className="border rounded max-h-40 overflow-y-auto">
                {query && filteredSales.length === 0 && (
                  <p className="p-2 text-sm text-muted-foreground">
                    No bills found
                  </p>
                )}

                {filteredSales.map((s) => (
                  <div
                    key={s.id}
                    className="p-2 hover:bg-muted cursor-pointer border-b"
                    onClick={() => handleSelectSale(s.id)}
                  >
                    Bill #{s.id} — Rs. {s.final_amount}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 🔹 SELECTED BILL */}
          {selectedSaleId && sale && (
            <div className="space-y-4">
              {/* Bill Info */}
              <div className="border p-2 rounded text-sm">
                <p>
                  <strong>Bill:</strong> #{sale.id}
                </p>
                <p>
                  <strong>Customer:</strong>{" "}
                  {sale.customer_name || "-"}
                </p>
                <p>
                  <strong>Total:</strong> Rs.{" "}
                  {sale.final_amount}
                </p>
              </div>

              {/* 🔹 RETURN REASON */}
              <div className="space-y-1">
                <label className="text-sm font-medium">
                  Reason for Return
                </label>
                <Textarea
                  placeholder="Enter reason (e.g., damaged, wrong item...)"
                  value={reason}
                  onChange={(e) =>
                    setReason(e.target.value)
                  }
                />
              </div>

              {/* 🔹 ITEMS */}
              <div className="space-y-2">
                <p className="text-sm font-medium">
                  Items
                </p>

                {saleLoading && (
                  <p className="text-xs">Loading...</p>
                )}

                {sale.sale_items?.map((si: any) => {
                  const selected = items.find(
                    (i) => i.sale_item_id === si.id
                  );

                  return (
                    <div
                      key={si.id}
                      className="flex items-center gap-2 border p-2 rounded"
                    >
                      <span className="flex-1">
                        {si.stock_batches?.items?.name}
                        {" "}
                        <span className="text-xs text-muted-foreground">
                          (sold: {si.quantity})
                        </span>
                      </span>

                      <Input
                        type="number"
                        placeholder="Qty"
                        className="w-20"
                        value={selected?.quantity || ""}
                        onChange={(e) =>
                          handleQtyChange(
                            si,
                            Number(e.target.value)
                          )
                        }
                      />

                      {selected && (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() =>
                            removeItem(si.id)
                          }
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 🔹 ACTION */}
              <div className="flex justify-end">
                <Button onClick={handleSubmit}>
                  Submit Return
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}