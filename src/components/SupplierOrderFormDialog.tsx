"use client";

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
import { Plus, Trash } from "lucide-react";
import { toast } from "sonner";

import { useSuppliers } from "@/hooks/suppliers/useSuppliers";
import { useItems } from "@/hooks/items/useItems";
import { useLocations } from "@/hooks/locations/useLocations";

import type { SupplierOrder } from "@/api/supplier_orders/_types";

interface Props {
  onSubmit: (data: any) => void;
  editData?: SupplierOrder | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerButton?: boolean;
}

export function SupplierOrderFormDialog({
  onSubmit,
  editData,
  open: controlledOpen,
  onOpenChange,
  triggerButton = true,
}: Props) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  // 🔹 DATA
  const { data: suppliers } = useSuppliers({ limit: 100 });
  const { data: itemsData } = useItems({ limit: 100 });
  const { data: locations } = useLocations({ limit: 100 });

  // 🔹 STATE
  const [supplierId, setSupplierId] = useState("");
  const [locationId, setLocationId] = useState("");
  const [orderedDate, setOrderedDate] = useState("");
  const [expectedDate, setExpectedDate] = useState("");
  const [items, setItems] = useState<any[]>([]);

  // 🔹 EDIT MODE
  useEffect(() => {
    if (editData) {
      setSupplierId(String(editData.suppliers?.id || ""));
      setOrderedDate(editData.ordered_data);
      setExpectedDate(editData.expected_date);

      // ⚠️ location not available in edit response → keep empty
      setLocationId("");

      setItems(
        editData.supplier_order_items.map((i) => ({
          item_id: i.items.id,
          unit_price: i.unit_price,
          quantity: i.quantity,
        }))
      );
    } else {
      setSupplierId("");
      setLocationId("");
      setOrderedDate("");
      setExpectedDate("");
      setItems([]);
    }
  }, [editData, open]);

  // 🔹 ADD ITEM
  const addItem = () => {
    setItems([...items, { item_id: "", unit_price: "", quantity: "" }]);
  };

  // 🔹 REMOVE ITEM
  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // 🔹 UPDATE ITEM
  const updateItem = (index: number, field: string, value: any) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  // 🔹 SUBMIT
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!supplierId || !orderedDate || !locationId || items.length === 0) {
      toast.error("Fill all required fields");
      return;
    }

    onSubmit({
      supplier_id: Number(supplierId),
      ordered_data: orderedDate,
      expected_date: expectedDate,
      location_id: Number(locationId), // ✅ IMPORTANT
      items: items.map((i) => ({
        item_id: Number(i.item_id),
        unit_price: Number(i.unit_price),
        quantity: Number(i.quantity),
      })),
    });

    setOpen(false);
  };

  const dialog = (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle>
          {editData ? "Edit Order" : "Create Order"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 🔹 Supplier */}
        <div className="space-y-2">
          <Label>Supplier *</Label>
          <select
            className="w-full border rounded px-3 py-2"
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
          >
            <option value="">Select supplier</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* 🔹 Location */}
        <div className="space-y-2">
          <Label>Location *</Label>
          <select
            className="w-full border rounded px-3 py-2"
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
          >
            <option value="">Select location</option>
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </div>

        {/* 🔹 Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Ordered Date *</Label>
            <Input
              type="date"
              value={orderedDate}
              onChange={(e) => setOrderedDate(e.target.value)}
            />
          </div>

          <div>
            <Label>Expected Date</Label>
            <Input
              type="date"
              value={expectedDate}
              onChange={(e) => setExpectedDate(e.target.value)}
            />
          </div>
        </div>

        {/* 🔹 Items */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <Label>Items *</Label>
            <Button type="button" size="sm" onClick={addItem}>
              <Plus className="w-4 h-4 mr-1" />
              Add Item
            </Button>
          </div>

          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-4 gap-2">
              {/* Item */}
              <select
                className="border rounded px-2"
                value={item.item_id}
                onChange={(e) =>
                  updateItem(index, "item_id", e.target.value)
                }
              >
                <option value="">Item</option>
                {itemsData.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name}
                  </option>
                ))}
              </select>

              {/* Price */}
              <Input
                placeholder="Price"
                type="number"
                value={item.unit_price}
                onChange={(e) =>
                  updateItem(index, "unit_price", e.target.value)
                }
              />

              {/* Quantity */}
              <Input
                placeholder="Qty"
                type="number"
                value={item.quantity}
                onChange={(e) =>
                  updateItem(index, "quantity", e.target.value)
                }
              />

              {/* Remove */}
              <Button
                type="button"
                variant="destructive"
                onClick={() => removeItem(index)}
              >
                <Trash className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* 🔹 Actions */}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => setOpen(false)}>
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
            <Plus className="w-4 h-4 mr-1" />
            New Order
          </Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}