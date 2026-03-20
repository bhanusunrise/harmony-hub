import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface AddReturnDialogProps {
  onAdd: (ret: {
    orderId: string;
    customer: string;
    item: string;
    reason: string;
    amount: number;
  }) => void;
}

export function AddReturnDialog({ onAdd }: AddReturnDialogProps) {
  const [open, setOpen] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [customer, setCustomer] = useState("");
  const [item, setItem] = useState("");
  const [reason, setReason] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId || !customer || !item || !reason || !amount) {
      toast.error("Please fill in all required fields");
      return;
    }
    onAdd({
      orderId, customer, item, reason,
      amount: parseFloat(amount),
    });
    toast.success("Return request created");
    setOpen(false);
    setOrderId(""); setCustomer(""); setItem(""); setReason(""); setAmount("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />New Return</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Return Request</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="orderId">Order Reference</Label>
              <Input id="orderId" placeholder="e.g. ORD-1042" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Refund Amount ($)</Label>
              <Input id="amount" type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="customer">Customer</Label>
            <Input id="customer" placeholder="e.g. BuildRight Construction" value={customer} onChange={(e) => setCustomer(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="item">Item</Label>
            <Input id="item" placeholder="e.g. Cordless Drill 18V" value={item} onChange={(e) => setItem(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reason">Reason</Label>
            <Textarea id="reason" placeholder="Describe the reason for return..." rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Submit Return</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
