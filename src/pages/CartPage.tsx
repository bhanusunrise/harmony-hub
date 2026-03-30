import { useState, useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

import BillItem from "@/components/BillItem";
import CartItems from "@/components/CartItems";
import BillPDF from "@/components/BillPDF";

import { useItems } from "@/hooks/items/useItems";
import type { CartItem } from "@/data/mock";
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

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow || !printRef.current) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice</title>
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
      <PageHeader title="Cart / Billing" />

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
          handlePrint={handlePrint}
        />
      </div>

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

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bill Preview</DialogTitle>
          </DialogHeader>

          <BillPDF
            cart={cart}
            customer={customer}
            subtotal={subtotal}
            discount={discountValue}
            grandTotal={grandTotal}
          />

          <Button onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-1.5" />
            Print
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}