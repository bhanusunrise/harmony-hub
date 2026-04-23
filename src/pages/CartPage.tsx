"use client";

import { useState, useRef, useEffect } from "react";
import { PageHeader } from "@/components/PageHeader";

import BillItem from "@/components/BillItem";
import CartItems from "@/components/CartItems";
import BillPDF from "@/components/BillPDF";
import BillPreview from "@/components/BillPreview";

import { useItems } from "@/hooks/items/useItems";
import { useStockByBarcode } from "@/hooks/stock_batches/useStockByBarcode";
import { useGroupedStock } from "@/hooks/stock_batches/useGroupedStock";
import { useBarcodeScanner } from "@/hooks/barcodes/useBarcodeScanner"; // 🔥 SAME AS ITEM FORM

import type { CartItem } from "@/hooks/items/types";
import { toast } from "sonner";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedItem, setSelectedItem] = useState("");
  const [qty, setQty] = useState("1");
  const [customer, setCustomer] = useState("");
  const [discount, setDiscount] = useState("0");
  const [previewOpen, setPreviewOpen] = useState(false);

  const printRef = useRef<HTMLDivElement>(null);

  const { data: items } = useItems({
    limit: 100,
    order_by: "name",
    order_dir: "asc",
  });

  const activeItems = items.filter((i) => i.status === "active");

  // 🔥 BARCODE SCANNER (REUSED)
  const {
    barcode: scannedBarcode,
    setBarcode: resetScanned,
  } = useBarcodeScanner();

  // 🔥 FETCH STOCK BY SCANNED BARCODE
  const {
    data: barcodeStock,
    error: barcodeError,
  } = useStockByBarcode(
    scannedBarcode
      ? {
          barcode: scannedBarcode,
          location_id: 1, // ⚠️ make dynamic later
        }
      : undefined
  );

  // 🔥 GROUPED STOCK FOR SELECTED ITEM
  const { data: groupedStock } = useGroupedStock(
    selectedItem
      ? {
          item_id: Number(selectedItem),
          location_id: 1,
        }
      : undefined
  );

  // 🔥 AUTO SELECT ITEM FROM BARCODE
 useEffect(() => {
  if (!scannedBarcode || !barcodeStock?.length) return;

  const itemId = String(barcodeStock[0].item_id);

  // ✅ Check if item exists in dropdown
  const exists = activeItems.some(
    (i) => String(i.id) === itemId
  );

  if (!exists) {
    toast.error("Scanned item not in active items");
    resetScanned(null);
    return;
  }

  // ✅ Only update if different (prevents flicker)
  setSelectedItem((prev) => {
    if (prev === itemId) return prev;
    return itemId;
  });

  toast.success("Item selected from barcode");

  resetScanned(null);
}, [barcodeStock, scannedBarcode, activeItems]);

  // 🔥 HANDLE BARCODE ERROR
  useEffect(() => {
    if (barcodeError) {
      toast.error("Item not found for barcode");
      resetScanned(null);
    }
  }, [barcodeError]);

  const addToCart = ({ selling_price, groupedStock }: any) => {
    if (!selectedItem || !qty || parseInt(qty) < 1) {
      toast.error("Select item, price and quantity");
      return;
    }

    const item = activeItems.find((i) => String(i.id) === selectedItem);
    if (!item) return;

    const quantity = parseInt(qty);

    const selectedGroup = groupedStock.find(
      (g: any) => g.selling_price === selling_price
    );

    if (!selectedGroup) {
      toast.error("Invalid price selection");
      return;
    }

    if (quantity > selectedGroup.total_quantity) {
      toast.error("Not enough stock available");
      return;
    }

    setCart((prev) => {
      const existing = prev.find(
        (c) =>
          c.itemId === String(item.id) &&
          c.unitPrice === selling_price
      );

      if (existing) {
        return prev.map((c) =>
          c.itemId === String(item.id) &&
          c.unitPrice === selling_price
            ? { ...c, quantity: c.quantity + quantity }
            : c
        );
      }

      return [
        ...prev,
        {
          itemId: String(item.id),
          name: item.name,
          sku: item.category ?? "-",
          unitPrice: selling_price,
          quantity,
          unitName: item.units?.abbravation ?? "",
        },
      ];
    });

    setQty("1");
    toast.success("Added to cart");
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((c) => c.itemId !== itemId));
  };

  const updateQty = (itemId: string, newQty: number) => {
    if (newQty < 1) return;
    setCart((prev) =>
      prev.map((c) =>
        c.itemId === itemId ? { ...c, quantity: newQty } : c
      )
    );
  };

  const subtotal = cart.reduce(
    (sum, c) => sum + c.unitPrice * c.quantity,
    0
  );

  const discountValue = parseFloat(discount || "0");
  const grandTotal = subtotal - discountValue;

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Cart / Billing" />

      {/* 🔥 Scanner hint */}
      <div className="text-sm text-muted-foreground">
        Scan barcode to auto-select item
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BillItem
          customer={customer}
          setCustomer={setCustomer}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          qty={qty}
          setQty={setQty}
          discount={discount}
          setDiscount={setDiscount}
          activeItems={activeItems}
          groupedStock={groupedStock}
          addToCart={addToCart}
        />

        <CartItems
          cart={cart}
          updateQty={updateQty}
          removeFromCart={removeFromCart}
          subtotal={subtotal}
          discount={discountValue}
          grandTotal={grandTotal}
          setPreviewOpen={setPreviewOpen}
        />
      </div>

      {/* Hidden Printable Content */}
      <div className="hidden">
        <BillPDF
          cart={cart}
          customer={customer}
          subtotal={subtotal}
          discount={discountValue}
          grandTotal={grandTotal}
          printRef={printRef}
        />
      </div>

      {/* Preview Dialog */}
      <BillPreview
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        printRef={printRef}
      >
        <BillPDF
          cart={cart}
          customer={customer}
          subtotal={subtotal}
          discount={discountValue}
          grandTotal={grandTotal}
        />
      </BillPreview>
    </div>
  );
}