import { useState } from "react";

import { useGroupedStock } from "@/hooks/stock_batches/useGroupedStock";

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
  const [selectedPrice, setSelectedPrice] = useState("");

  // ✅ NEW: fetch grouped stock when item selected
  const { data: groupedStock } = useGroupedStock(
    selectedItem
      ? { item_id: Number(selectedItem), location_id: 1 } ///Hardcoded location
      : ({} as any)
  );

  // auto-select if only one price group
  const effectivePrice =
    groupedStock.length === 1
      ? String(groupedStock[0].selling_price)
      : selectedPrice;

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
              setSelectedPrice(""); // reset price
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

        {/* 🔥 PRICE GROUP SELECTOR */}
        {selectedItem && groupedStock.length > 0 && (
          <div className="space-y-2">
            <Label>Select Price *</Label>
            <Select value={selectedPrice} onValueChange={setSelectedPrice}>
              <SelectTrigger>
                <SelectValue placeholder="Select price" />
              </SelectTrigger>

              <SelectContent>
                {groupedStock.map((g: any) => (
                  <SelectItem
                    key={g.selling_price}
                    value={String(g.selling_price)}
                  >
                    {g.selling_price.toFixed(2)} LKR - Qty: {g.total_quantity}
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
            if (!effectivePrice) return;

            // 🔥 send selected price group instead of batch
            addToCart({
              selling_price: Number(effectivePrice),
              groupedStock,
            });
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