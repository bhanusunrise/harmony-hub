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
import { Trash2, Eye, Printer, ShoppingCart } from "lucide-react";

export default function CartItems({
  cart,
  updateQty,
  removeFromCart,
  subtotal,
  discount,
  discountAmount,
  taxRate,
  taxAmount,
  grandTotal,
  setPreviewOpen,
  handlePrint,
}: any) {
  return (
    <Card className="lg:col-span-2">
      <CardHeader className="pb-3 flex flex-row justify-between">
        <CardTitle className="text-base">Cart Items ({cart.length})</CardTitle>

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
                  <TableRow key={c.itemId}>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>{c.unitName}</TableCell>
                    <TableCell className="text-right">
                      ${c.unitPrice.toFixed(2)}
                    </TableCell>

                    <TableCell>
                      <Input
                        type="number"
                        value={c.quantity}
                        onChange={(e) =>
                          updateQty(c.itemId, parseInt(e.target.value) || 1)
                        }
                      />
                    </TableCell>

                    <TableCell className="text-right">
                      ${(c.unitPrice * c.quantity).toFixed(2)}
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
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax ({taxRate}%)</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>

                <Separator />

                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}