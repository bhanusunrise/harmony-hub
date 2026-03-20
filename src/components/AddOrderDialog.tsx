import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface AddOrderDialogProps {
  onAdd: (order: {
    supplier: string;
    items: number;
    total: number;
    status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
    expectedDelivery: string;
  }) => void;
}

export function AddOrderDialog({ onAdd }: AddOrderDialogProps) {
  const [open, setOpen] = useState(false);
  const [supplier, setSupplier] = useState("");
  const [items, setItems] = useState("");
  const [total, setTotal] = useState("");
  const [status, setStatus] = useState<string>("pending");
  const [expectedDelivery, setExpectedDelivery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supplier || !items || !total || !expectedDelivery) {
      toast.error("Please fill in all required fields");
      return;
    }
    onAdd({
      supplier,
      items: parseInt(items),
      total: parseFloat(total),
      status: status as "pending" | "confirmed" | "shipped" | "delivered" | "cancelled",
      expectedDelivery,
    });
    toast.success("Order created successfully");
    setOpen(false);
    setSupplier(""); setItems(""); setTotal(""); setStatus("pending"); setExpectedDelivery("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />New Order</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Order</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="supplier">Supplier</Label>
            <Input id="supplier" placeholder="e.g. Bosch Industrial" value={supplier} onChange={(e) => setSupplier(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="items">Items</Label>
              <Input id="items" type="number" min="1" placeholder="0" value={items} onChange={(e) => setItems(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="total">Total ($)</Label>
              <Input id="total" type="number" min="0" step="0.01" placeholder="0.00" value={total} onChange={(e) => setTotal(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="delivery">Expected Delivery</Label>
            <Input id="delivery" type="date" value={expectedDelivery} onChange={(e) => setExpectedDelivery(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Create Order</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
