import { useState, useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, Printer, Eye, ShoppingCart } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { items as stockItems } from "@/data/mock";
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

  const activeItems = stockItems.filter(i => i.status === 'active');

  const addToCart = () => {
    if (!selectedItem || !qty || parseInt(qty) < 1) {
      toast.error("Select an item and quantity");
      return;
    }
    const item = activeItems.find(i => i.id === selectedItem);
    if (!item) return;

    setCart(prev => {
      const existing = prev.find(c => c.itemId === item.id);
      if (existing) {
        return prev.map(c => c.itemId === item.id ? { ...c, quantity: c.quantity + parseInt(qty) } : c);
      }
      return [...prev, { itemId: item.id, name: item.name, sku: item.sku, unitPrice: item.unitPrice, quantity: parseInt(qty), unitName: item.unitName }];
    });
    setSelectedItem("");
    setQty("1");
    toast.success("Added to cart");
  };

  const removeFromCart = (itemId: string) => setCart(prev => prev.filter(c => c.itemId !== itemId));
  const updateQty = (itemId: string, newQty: number) => {
    if (newQty < 1) return;
    setCart(prev => prev.map(c => c.itemId === itemId ? { ...c, quantity: newQty } : c));
  };

  const subtotal = cart.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0);
  const discountAmount = (subtotal * parseFloat(discount || "0")) / 100;
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = (taxableAmount * taxRate) / 100;
  const grandTotal = taxableAmount + taxAmount;

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow || !printRef.current) return;
    printWindow.document.write(`
      <html><head><title>Invoice</title>
      <style>
        body { font-family: system-ui, sans-serif; padding: 40px; color: #1a1a1a; max-width: 800px; margin: 0 auto; }
        table { width: 100%; border-collapse: collapse; margin: 16px 0; }
        th, td { padding: 8px 12px; text-align: left; border-bottom: 1px solid #e5e5e5; }
        th { font-weight: 600; background: #f8f8f8; }
        .text-right { text-align: right; }
        .summary { margin-top: 20px; }
        .summary td { border: none; padding: 4px 12px; }
        .total-row { font-weight: 700; font-size: 1.1em; border-top: 2px solid #333; }
        h1 { margin-bottom: 4px; }
        .meta { color: #666; font-size: 0.9em; margin-bottom: 24px; }
        @media print { body { padding: 20px; } }
      </style></head><body>
      ${printRef.current.innerHTML}
      </body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const BillContent = () => (
    <div ref={previewOpen ? undefined : printRef}>
      <div ref={previewOpen ? printRef : undefined}>
        <h1 className="text-xl font-bold text-foreground">HardwareOps Invoice</h1>
        <p className="text-sm text-muted-foreground mb-1">Date: {new Date().toLocaleDateString()}</p>
        {customer && <p className="text-sm text-muted-foreground mb-4">Customer: {customer}</p>}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Qty</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cart.map(c => (
              <TableRow key={c.itemId}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{c.sku}</TableCell>
                <TableCell>{c.unitName}</TableCell>
                <TableCell className="text-right tabular-nums">${c.unitPrice.toFixed(2)}</TableCell>
                <TableCell className="text-right tabular-nums">{c.quantity}</TableCell>
                <TableCell className="text-right tabular-nums font-medium">${(c.unitPrice * c.quantity).toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex justify-end mt-4">
          <table className="summary">
            <tbody>
              <tr><td className="text-muted-foreground">Subtotal</td><td className="text-right tabular-nums">${subtotal.toFixed(2)}</td></tr>
              {parseFloat(discount || "0") > 0 && (
                <tr><td className="text-muted-foreground">Discount ({discount}%)</td><td className="text-right tabular-nums text-destructive">-${discountAmount.toFixed(2)}</td></tr>
              )}
              <tr><td className="text-muted-foreground">Tax ({taxRate}%)</td><td className="text-right tabular-nums">${taxAmount.toFixed(2)}</td></tr>
              <tr className="total-row"><td className="font-bold pt-2">Grand Total</td><td className="text-right tabular-nums font-bold pt-2">${grandTotal.toFixed(2)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Cart / Billing" description="Add items, calculate totals, and generate bills" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add items panel */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2"><ShoppingCart className="h-4 w-4" />Add Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Customer Name</Label>
              <Input placeholder="e.g. BuildRight Construction" value={customer} onChange={(e) => setCustomer(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Select Item *</Label>
              <Select value={selectedItem} onValueChange={setSelectedItem}>
                <SelectTrigger><SelectValue placeholder="Choose an item" /></SelectTrigger>
                <SelectContent>
                  {activeItems.map(i => (
                    <SelectItem key={i.id} value={i.id}>{i.name} — ${i.unitPrice.toFixed(2)}/{i.unitName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Quantity *</Label>
              <Input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} />
            </div>
            <Button className="w-full" onClick={addToCart}><Plus className="h-4 w-4 mr-1.5" />Add to Cart</Button>
            <Separator />
            <div className="space-y-2">
              <Label>Discount (%)</Label>
              <Input type="number" min="0" max="100" step="0.5" value={discount} onChange={(e) => setDiscount(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        {/* Cart table */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base">Cart Items ({cart.length})</CardTitle>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" disabled={cart.length === 0} onClick={() => setPreviewOpen(true)}>
                <Eye className="h-4 w-4 mr-1.5" />Preview
              </Button>
              <Button size="sm" disabled={cart.length === 0} onClick={handlePrint}>
                <Printer className="h-4 w-4 mr-1.5" />Print Bill
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {cart.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ShoppingCart className="h-10 w-10 mx-auto mb-3 opacity-40" />
                <p>Cart is empty. Add items to get started.</p>
              </div>
            ) : (
              <>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Unit</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right w-28">Qty</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cart.map(c => (
                      <TableRow key={c.itemId}>
                        <TableCell>
                          <div><span className="font-medium">{c.name}</span><br /><span className="font-mono text-xs text-muted-foreground">{c.sku}</span></div>
                        </TableCell>
                        <TableCell>{c.unitName}</TableCell>
                        <TableCell className="text-right tabular-nums">${c.unitPrice.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <Input type="number" min="1" className="w-20 ml-auto text-right h-8" value={c.quantity}
                            onChange={(e) => updateQty(c.itemId, parseInt(e.target.value) || 1)} />
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-medium">${(c.unitPrice * c.quantity).toFixed(2)}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeFromCart(c.itemId)}>
                            <Trash2 className="h-3.5 w-3.5 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <Separator className="my-4" />
                <div className="flex justify-end">
                  <div className="w-64 space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="tabular-nums">${subtotal.toFixed(2)}</span></div>
                    {parseFloat(discount || "0") > 0 && (
                      <div className="flex justify-between"><span className="text-muted-foreground">Discount ({discount}%)</span><span className="tabular-nums text-destructive">-${discountAmount.toFixed(2)}</span></div>
                    )}
                    <div className="flex justify-between"><span className="text-muted-foreground">Tax ({taxRate}%)</span><span className="tabular-nums">${taxAmount.toFixed(2)}</span></div>
                    <Separator />
                    <div className="flex justify-between font-bold text-base"><span>Grand Total</span><span className="tabular-nums">${grandTotal.toFixed(2)}</span></div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Hidden print content */}
      <div className="hidden"><BillContent /></div>

      {/* Preview dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Bill Preview</DialogTitle>
          </DialogHeader>
          <BillContent />
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setPreviewOpen(false)}>Close</Button>
            <Button onClick={() => { setPreviewOpen(false); handlePrint(); }}><Printer className="h-4 w-4 mr-1.5" />Print</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
