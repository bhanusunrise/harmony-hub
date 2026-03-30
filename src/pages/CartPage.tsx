import { useState, useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

import BillItem from "@/components/BillItem";
import CartItems from "@/components/CartItems";
import BillPDF from "@/components/BillPDF";

import { useItems } from "@/hooks/items/useItems"; // ✅ NEW
import type { CartItem } from "@/data/mock";
import { toast } from "sonner";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedItem, setSelectedItem] = useState("");
  const [qty, setQty] = useState("1");
  const [customer, setCustomer] = useState("");
  const [discount, setDiscount] = useState("0");
  const [taxRate] = useState(8.5);
  const [previewOpen, setPreviewOpen] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  // ✅ FETCH ITEMS FROM API
  const { data: items } = useItems({
    limit: 100,
    order_by: "name",
    order_dir: "asc",
  });

  // ✅ SAME FILTER LOGIC
  const activeItems = items.filter((i) => i.status === "active");

  // ✅ Add to cart (UNCHANGED LOGIC — adapted mapping only)
  const addToCart = () => {
    if (!selectedItem || !qty || parseInt(qty) < 1) {
      toast.error("Select an item and quantity");
      return;
    }

    const item = activeItems.find((i) => String(i.id) === selectedItem);
    if (!item) return;

    setCart((prev) => {
      const existing = prev.find((c) => c.itemId === String(item.id));

      if (existing) {
        return prev.map((c) =>
          c.itemId === String(item.id)
            ? { ...c, quantity: c.quantity + parseInt(qty) }
            : c
        );
      }

      return [
        ...prev,
        {
          itemId: String(item.id),
          name: item.name,
          sku: item.category ?? "-", // fallback since no SKU
          unitPrice: 0, // ⚠️ placeholder (no price in items table)
          quantity: parseInt(qty),
          unitName: item.units?.abbravation ?? "",
        },
      ];
    });

    setSelectedItem("");
    setQty("1");
    toast.success("Added to cart");
  };

  // ❌ DO NOT TOUCH BELOW (UNCHANGED)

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

  const discountAmount =
    (subtotal * parseFloat(discount || "0")) / 100;

  const taxableAmount = subtotal - discountAmount;

  const taxAmount = (taxableAmount * taxRate) / 100;

  const grandTotal = taxableAmount + taxAmount;

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow || !printRef.current) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice</title>
          <style>
            body { font-family: system-ui; padding: 40px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 8px; border-bottom: 1px solid #ddd; }
          </style>
        </head>
        <body>
          ${printRef.current.innerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Cart / Billing"
        description="Add items, calculate totals, and generate bills"
      />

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
          activeItems={activeItems} // ✅ now from API
          addToCart={addToCart}
        />

        <CartItems
          cart={cart}
          updateQty={updateQty}
          removeFromCart={removeFromCart}
          subtotal={subtotal}
          discount={discount}
          discountAmount={discountAmount}
          taxRate={taxRate}
          taxAmount={taxAmount}
          grandTotal={grandTotal}
          setPreviewOpen={setPreviewOpen}
          handlePrint={handlePrint}
        />
      </div>

      <div className="hidden">
        <BillPDF
          cart={cart}
          customer={customer}
          subtotal={subtotal}
          discount={discount}
          discountAmount={discountAmount}
          taxRate={taxRate}
          taxAmount={taxAmount}
          grandTotal={grandTotal}
          printRef={printRef}
        />
      </div>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Bill Preview</DialogTitle>
          </DialogHeader>

          <BillPDF
            cart={cart}
            customer={customer}
            subtotal={subtotal}
            discount={discount}
            discountAmount={discountAmount}
            taxRate={taxRate}
            taxAmount={taxAmount}
            grandTotal={grandTotal}
          />

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setPreviewOpen(false)}>
              Close
            </Button>
            <Button
              onClick={() => {
                setPreviewOpen(false);
                handlePrint();
              }}
            >
              <Printer className="h-4 w-4 mr-1.5" />
              Print
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}