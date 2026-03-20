import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface AddInvoiceDialogProps {
  onAdd: (invoice: {
    customer: string;
    items: number;
    total: number;
    status: "draft" | "sent" | "paid" | "overdue";
    dueDate: string;
  }) => void;
}

export function AddInvoiceDialog({ onAdd }: AddInvoiceDialogProps) {
  const [open, setOpen] = useState(false);
  const [customer, setCustomer] = useState("");
  const [items, setItems] = useState("");
  const [total, setTotal] = useState("");
  const [status, setStatus] = useState<string>("draft");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !items || !total || !dueDate) {
      toast.error("Please fill in all required fields");
      return;
    }
    onAdd({
      customer,
      items: parseInt(items),
      total: parseFloat(total),
      status: status as "draft" | "sent" | "paid" | "overdue",
      dueDate,
    });
    toast.success("Invoice created successfully");
    setOpen(false);
    setCustomer(""); setItems(""); setTotal(""); setStatus("draft"); setDueDate("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />New Invoice</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Invoice</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="customer">Customer</Label>
            <Input id="customer" placeholder="e.g. BuildRight Construction" value={customer} onChange={(e) => setCustomer(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="items">Items</Label>
              <Input id="items" type="number" min="1" value={items} onChange={(e) => setItems(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="total">Amount ($)</Label>
              <Input id="total" type="number" min="0" step="0.01" value={total} onChange={(e) => setTotal(e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input id="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Create Invoice</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
