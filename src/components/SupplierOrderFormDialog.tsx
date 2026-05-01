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
import { useBarcodeScanner } from "@/hooks/barcodes/useBarcodeScanner"; // 🔥 NEW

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

  const { data: suppliers } = useSuppliers({ limit: 100 });
  const { data: itemsData } = useItems({ limit: 100 });
  const { data: locations } = useLocations({ limit: 100 });

  // 🔥 barcode scanner
  const { barcode: scannedBarcode, setBarcode: resetScan } = useBarcodeScanner();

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
      setLocationId("");

      setItems(
        editData.supplier_order_items.map((i) => ({
          item_id: i.items.id,
          barcode: i.items.barcode || "",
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

  // 🔥 HANDLE SCAN → AUTO ADD ITEM
  useEffect(() => {
    if (!scannedBarcode || !open) return;

    const found = itemsData.find((i) => i.barcode === scannedBarcode);

    if (!found) {
      toast.error("Item not found for scanned barcode");
      return;
    }

    setItems((prev) => [
      ...prev,
      {
        item_id: found.id,
        barcode: scannedBarcode,
        unit_price: "",
        quantity: "",
      },
    ]);

    resetScan(null);
    toast.success(`Added: ${found.name}`);
  }, [scannedBarcode, open]);

  // 🔹 ADD ITEM
  const addItem = () => {
    setItems([...items, { item_id: "", barcode: "", unit_price: "", quantity: "" }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: string, value: any) => {
    const updated = [...items];
    updated[index][field] = value;

    // 🔥 barcode → auto resolve item_id
    if (field === "barcode") {
      const found = itemsData.find((i) => i.barcode === value);
      if (found) {
        updated[index].item_id = found.id;
      }
    }

    // 🔥 item_id → set barcode
    if (field === "item_id") {
      const found = itemsData.find((i) => i.id === Number(value));
      if (found) {
        updated[index].barcode = found.barcode || "";
      }
    }

    setItems(updated);
  };

  // 🔹 SUBMIT
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!supplierId || !orderedDate || items.length === 0) {
  toast.error("Fill all required fields");
  return;
}

    const payload: any = {
  supplier_id: Number(supplierId),
  ordered_data: orderedDate,
  expected_date: expectedDate,
  items: items.map((i) => ({
    item_id: i.item_id || undefined,
    barcode: i.barcode || undefined,
    unit_price: Number(i.unit_price),
    quantity: Number(i.quantity),
  })),
};

// only include location when creating
if (!editData) {
  payload.location_id = Number(locationId);
}

onSubmit(payload);

    setOpen(false);
  };

  const dialog = (
    <DialogContent className="max-w-3xl">
      <DialogHeader>
        <DialogTitle>
          {editData ? "Edit Order" : "Create Order"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Supplier */}
        <div className="space-y-2">
          <Label>Supplier *</Label>
          <select className="w-full border rounded px-3 py-2"
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}>
            <option value="">Select supplier</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label>Location *</Label>
          <select className="w-full border rounded px-3 py-2"
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}>
            <option value="">Select location</option>
            {locations.map((l) => (
              <option key={l.id} value={l.id}>{l.name}</option>
            ))}
          </select>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <Input type="date" value={orderedDate} onChange={(e)=>setOrderedDate(e.target.value)} />
          <Input type="date" value={expectedDate} onChange={(e)=>setExpectedDate(e.target.value)} />
        </div>

        {/* ITEMS */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <Label>Items *</Label>
            <Button type="button" size="sm" onClick={addItem}>
              <Plus className="w-4 h-4 mr-1" /> Add Item
            </Button>
          </div>

          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-5 gap-2">

              {/* Barcode */}
              <Input
                placeholder="Scan / Barcode"
                value={item.barcode || ""}
                onChange={(e)=>updateItem(index,"barcode",e.target.value)}
              />

              {/* Item */}
              <select
                className="border rounded px-2"
                value={item.item_id}
                onChange={(e)=>updateItem(index,"item_id",e.target.value)}
              >
                <option value="">Item</option>
                {itemsData.map((i)=>(
                  <option key={i.id} value={i.id}>{i.name}</option>
                ))}
              </select>

              <Input placeholder="Price" type="number"
                value={item.unit_price}
                onChange={(e)=>updateItem(index,"unit_price",e.target.value)}
              />

              <Input placeholder="Qty" type="number"
                value={item.quantity}
                onChange={(e)=>updateItem(index,"quantity",e.target.value)}
              />

              <Button type="button" variant="destructive"
                onClick={()=>removeItem(index)}>
                <Trash className="w-4 h-4"/>
              </Button>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={()=>setOpen(false)}>Cancel</Button>
          <Button type="submit">{editData ? "Update" : "Create"}</Button>
        </div>
      </form>
    </DialogContent>
  );

  if (triggerButton) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1" /> New Order
          </Button>
        </DialogTrigger>
        {dialog}
      </Dialog>
    );
  }

  return <Dialog open={open} onOpenChange={setOpen}>{dialog}</Dialog>;
}