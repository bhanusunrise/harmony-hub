import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Trash2, Eye, Printer, ShoppingCart, Save } from "lucide-react";

import { useCreateSale } from "@/hooks/billing/useCreateSale";
import { useReduceStock } from "@/hooks/stock_batches/useReduceStock";

import { toast } from "sonner";

export default function CartItems({
  cart,
  updateQty,
  removeFromCart,
  subtotal,
  discount,
  grandTotal,
  setPreviewOpen,
  handlePrint,
}: any) {
  const { createSale, loading: saving } = useCreateSale();
  const { reduceStock } = useReduceStock();

  // 🔥 SAVE BILL HANDLER
  const handleSaveBill = async () => {
  if (!cart.length) return;

  try {
    const saleItems: any[] = [];

    // 🔥 1. Reduce stock + collect batches
    for (const item of cart) {
      const res = await reduceStock({
        item_id: Number(item.itemId),
        location_id: 1,
        quantity: item.quantity,
      });

      if (!res) throw new Error("Stock reduction failed");

      // 🔥 collect used batches
      res.used_batches.forEach((b) => {
        saleItems.push({
          stock_batch_id: b.batch_id,
          quantity: b.quantity,
        });
      });
    }

    // 🔥 2. Create sale with REAL batch IDs
    await createSale({
      customer_name: undefined,
      discount: discount,
      items: saleItems,
    });

    toast.success("Bill saved successfully");

  } catch (err) {
    console.error(err);
    toast.error("Failed to save bill");
  }
};

  return (
    <Card className="lg:col-span-2">
      <CardHeader className="pb-3 flex flex-row justify-between">
        <CardTitle className="text-base">
          Cart Items ({cart.length})
        </CardTitle>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={!cart.length}
            onClick={() => setPreviewOpen(true)}
          >
            <Eye className="h-4 w-4 mr-1.5" /> Preview
          </Button>

          <Button size="sm" disabled={!cart.length} onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-1.5" /> Print
          </Button>

          {/* 🔥 NEW SAVE BUTTON */}
          <Button
            size="sm"
            disabled={!cart.length || saving}
            onClick={handleSaveBill}
          >
            <Save className="h-4 w-4 mr-1.5" />
            {saving ? "Saving..." : "Save Bill"}
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {!cart.length ? (
          <div className="text-center py-12 text-muted-foreground">
            <ShoppingCart className="h-10 w-10 mx-auto mb-3 opacity-40" />
            Cart is empty
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {cart.map((c: any) => (
                  <TableRow key={`${c.itemId}-${c.unitPrice}`}>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>{c.unitName}</TableCell>

                    <TableCell className="text-right">
                      Rs. {c.unitPrice.toFixed(2)}
                    </TableCell>

                    <TableCell>
                      <Input
                        type="number"
                        value={c.quantity}
                        onChange={(e) =>
                          updateQty(
                            c.itemId,
                            parseInt(e.target.value) || 1
                          )
                        }
                      />
                    </TableCell>

                    <TableCell className="text-right">
                      Rs. {(c.unitPrice * c.quantity).toFixed(2)}
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="ghost"
                        onClick={() => removeFromCart(c.itemId)}
                      >
                        <Trash2 className="text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <Separator className="my-4" />

            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Discount</span>
                  <span>- Rs. {discount.toFixed(2)}</span>
                </div>

                <Separator />

                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>Rs. {grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}