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

// 🔥 You need this hook (same pattern as sales)
import { useSupplierOrders } from "@/hooks/supplier_orders/useSupplierOrders";
import { useSupplierOrder } from "@/hooks/supplier_orders/useSupplierOrder";

type SupplierReturnItemInput = {
  item_id: number;
  supplier_order_item_id: number;
  stock_batch_id?: number;
  quantity: number;
  unit_price: number;
};

interface Props {
  onAdd: (data: any) => void;
}

export function AddSupplierReturnDialog({ onAdd }: Props) {
  const [open, setOpen] = useState(false);

  const [query, setQuery] = useState("");
  const [selectedOrderId, setSelectedOrderId] =
    useState<number | null>(null);

  const [reason, setReason] = useState("");

  const { data: orders } = useSupplierOrders();
  const { data: order, loading } = useSupplierOrder(
    selectedOrderId || undefined
  );

  const [items, setItems] = useState<
    SupplierReturnItemInput[]
  >([]);

  // 🔹 filter orders
  const filteredOrders = useMemo(() => {
    if (!query) return [];
    return orders.filter((o) =>
      String(o.id).includes(query)
    );
  }, [query, orders]);

  const handleSelectOrder = (id: number) => {
    setSelectedOrderId(id);
    setItems([]);
  };

  // 🔹 quantity change
  const handleQtyChange = (orderItem: any, qty: number) => {
    if (qty <= 0) return;

    if (qty > orderItem.quantity) {
      alert("Cannot return more than ordered quantity");
      return;
    }

    setItems((prev) => {
      const existing = prev.find(
        (i) => i.supplier_order_item_id === orderItem.id
      );

      if (existing) {
        return prev.map((i) =>
          i.supplier_order_item_id === orderItem.id
            ? { ...i, quantity: qty }
            : i
        );
      }

      return [
        ...prev,
        {
          item_id: orderItem.items.id,
          supplier_order_item_id: orderItem.id,
          quantity: qty,
          unit_price: orderItem.unit_price,
        },
      ];
    });
  };

  const removeItem = (id: number) => {
    setItems((prev) =>
      prev.filter((i) => i.supplier_order_item_id !== id)
    );
  };

  const handleSubmit = () => {
    if (!order || items.length === 0) {
      alert("Select items");
      return;
    }

    if (!reason.trim()) {
      alert("Enter reason");
      return;
    }

    onAdd({
      supplier_order_id: order.id,
      supplier_id: order.supplier_id,
      reason,
      items,
    });

    setOpen(false);
    setQuery("");
    setSelectedOrderId(null);
    setItems([]);
    setReason("");
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Add Supplier Return
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl space-y-4">
          <DialogHeader>
            <DialogTitle>
              Create Supplier Return
            </DialogTitle>
          </DialogHeader>

          {/* 🔹 SEARCH */}
          {!selectedOrderId && (
            <div className="space-y-2">
              <Input
                placeholder="Type Order ID..."
                value={query}
                onChange={(e) =>
                  setQuery(e.target.value)
                }
              />

              <div className="border rounded max-h-40 overflow-y-auto">
                {filteredOrders.map((o) => (
                  <div
                    key={o.id}
                    className="p-2 hover:bg-muted cursor-pointer border-b"
                    onClick={() => handleSelectOrder(o.id)}
                  >
                    Order #{o.id}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 🔹 ORDER DETAILS */}
          {selectedOrderId && order && (
            <div className="space-y-4">
              <div className="border p-2 rounded text-sm">
                <p>
                  <strong>Order:</strong> #{order.id}
                </p>
                <p>
                  <strong>Supplier:</strong>{" "}
                  {order.suppliers?.name || "-"}
                </p>
              </div>

              {/* 🔹 REASON */}
              <Textarea
                placeholder="Reason..."
                value={reason}
                onChange={(e) =>
                  setReason(e.target.value)
                }
              />

              {/* 🔹 ITEMS */}
              <div className="space-y-2">
                {loading && <p>Loading...</p>}

                {order.supplier_order_items?.map(
                  (item: any) => {
                    const selected = items.find(
                      (i) =>
                        i.supplier_order_item_id === item.id
                    );

                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 border p-2 rounded"
                      >
                        <span className="flex-1">
                          {item.items?.name} (ordered:{" "}
                          {item.quantity})
                        </span>

                        <Input
                          type="number"
                          className="w-20"
                          value={selected?.quantity || ""}
                          onChange={(e) =>
                            handleQtyChange(
                              item,
                              Number(e.target.value)
                            )
                          }
                        />

                        {selected && (
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() =>
                              removeItem(item.id)
                            }
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    );
                  }
                )}
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSubmit}>
                  Submit
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}