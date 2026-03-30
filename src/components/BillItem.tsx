import { useState } from "react";
import { useStockBatches } from "@/hooks/stock_batches/useStockBatches";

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

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { Plus, ShoppingCart } from "lucide-react";

export default function BillItem({
  customer,
  setCustomer,
  selectedItem,
  setSelectedItem,
  qty,
  setQty,
  discount,
  setDiscount,
  activeItems,
  addToCart,
}: any) {
  const [selectedBatch, setSelectedBatch] = useState("");

  // ✅ fetch batches when item selected
  const { data: batches } = useStockBatches(
    selectedItem
      ? { item_id: Number(selectedItem) } // 🔥 location_id removed
      : undefined
  );

  // auto-select if only one batch
  const effectiveBatch =
    batches.length === 1 ? String(batches[0].id) : selectedBatch;

  return (
    <Card className="lg:col-span-1">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <ShoppingCart className="h-4 w-4" /> Add Items
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Customer */}
        <div className="space-y-2">
          <Label>Customer Name</Label>
          <Input
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
          />
        </div>

        {/* Item */}
        <div className="space-y-2">
          <Label>Select Item *</Label>
          <Select
            value={selectedItem}
            onValueChange={(val) => {
              setSelectedItem(val);
              setSelectedBatch(""); // reset batch
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Choose an item" />
            </SelectTrigger>

            <SelectContent>
              {activeItems.map((i: any) => (
                <SelectItem key={i.id} value={String(i.id)}>
                  {i.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 🔥 Batch Selector */}
        {selectedItem && batches.length > 1 && (
          <div className="space-y-2">
            <Label>Select Stock Batch *</Label>
            <Select value={selectedBatch} onValueChange={setSelectedBatch}>
              <SelectTrigger>
                <SelectValue placeholder="Select batch" />
              </SelectTrigger>

              <SelectContent>
                {batches.map((b: any) => (
                  <SelectItem key={b.id} value={String(b.id)}>
                    Batch #{b.id} — ${b.selling_price.toFixed(2)} — Qty:{" "}
                    {b.quantity_remaining}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Quantity */}
        <div className="space-y-2">
          <Label>Quantity *</Label>
          <Input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
          />
        </div>

        {/* Add */}
        <Button
          className="w-full"
          onClick={() => {
            if (!effectiveBatch) return;
            addToCart(effectiveBatch); // 🔥 pass batch
          }}
        >
          <Plus className="h-4 w-4 mr-1.5" /> Add to Cart
        </Button>

        <Separator />

        {/* Discount */}
        <div className="space-y-2">
          <Label>Discount (%)</Label>
          <Input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
          />
        </div>
      </CardContent>
    </Card>
  );
}