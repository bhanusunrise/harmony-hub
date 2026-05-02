import { useState, useMemo, useEffect } from "react";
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
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { useAddStockBatch } from "@/hooks/stock_batches/useAddStockBatch";
import { useSupplierOrders } from "@/hooks/supplier_orders/useSupplierOrders";
import { useLocations } from "@/hooks/locations/useLocations";

import type { AddStockBatchRequest } from "@/api/stock_batches/_types";

interface Props {
  triggerButton?: boolean;
  onSuccess?: () => void;
}

export function StockBatchFormDialog({
  triggerButton = true,
  onSuccess,
}: Props) {
  const [open, setOpen] = useState(false);

  const [orderId, setOrderId] = useState<string>("");
  const [orderItemId, setOrderItemId] = useState<string>("");
  const [locationId, setLocationId] = useState<string>("");
  const [quantity, setQuantity] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");

  const { addStockBatch } = useAddStockBatch();

  const { data: orders, setParams } = useSupplierOrders();

  const { data: locations } = useLocations();

  // 🔹 SELECTED ORDER
  const selectedOrder = useMemo(
    () => orders.find((o) => String(o.id) === orderId),
    [orderId, orders]
  );

  // 🔹 SELECTED ORDER ITEM
  const selectedOrderItem = useMemo(
    () =>
      selectedOrder?.supplier_order_items.find(
        (i) => String(i.id) === orderItemId
      ),
    [orderItemId, selectedOrder]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!orderId || !orderItemId || !locationId || !quantity) {
      toast.error("Fill all required fields");
      return;
    }

    const payload: AddStockBatchRequest = {
      item_id: selectedOrderItem!.items.id, // ✅ AUTO
      location_id: Number(locationId),
      quantity: Number(quantity),
      purchase_price: selectedOrderItem!.unit_price, // 🔥 AUTO
      selling_price: Number(sellingPrice || 0),
      supplier_order_item_id: Number(orderItemId),
    };

    const res = await addStockBatch(payload);

    if (res) {
      toast.success("Stock added");
      setOpen(false);
      onSuccess?.();
    }
  };

  // Ensure sufficient data is loaded for selection
useEffect(() => {
  setParams({
    limit: 100,
    offset: 0,
    order_dir: "desc",
  });
}, [setParams]);

  const dialog = (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Add Stock Batch</DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        {/* 🔹 ORDER SELECT */}
        <div>
          <Label>Supplier Order *</Label>
          <Select value={orderId} onValueChange={(val) => {
            setOrderId(val);
            setOrderItemId(""); // reset item when order changes
          }}>
            <SelectTrigger>
              <SelectValue placeholder="Select order" />
            </SelectTrigger>
            <SelectContent>
              {orders.map((o) => (
                <SelectItem key={o.id} value={String(o.id)}>
                  #{o.id} - {o.suppliers?.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 🔹 ORDER ITEM SELECT */}
        <div>
          <Label>Order Item *</Label>
          <Select
            value={orderItemId}
            onValueChange={setOrderItemId}
            disabled={!selectedOrder}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select item" />
            </SelectTrigger>
            <SelectContent>
              {selectedOrder?.supplier_order_items.map((item) => (
                <SelectItem key={item.id} value={String(item.id)}>
                  {item.items.name} ({item.items.units.abbravation}) - Rs.{item.unit_price}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 🔹 AUTO PURCHASE PRICE */}
        <div>
          <Label>Purchase Price</Label>
          <Input
            value={selectedOrderItem?.unit_price ?? ""}
            disabled
          />
        </div>

        {/* 🔹 LOCATION */}
        <div>
          <Label>Location *</Label>
          <Select value={locationId} onValueChange={setLocationId}>
            <SelectTrigger>
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc.id} value={String(loc.id)}>
                  {loc.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 🔹 QUANTITY */}
        <div>
          <Label>Quantity *</Label>
          <Input
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        {/* 🔹 SELLING PRICE */}
        <div>
          <Label>Selling Price</Label>
          <Input
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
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

          <Button type="submit">Add</Button>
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
            Add Stock
          </Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}