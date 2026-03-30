import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function BillPDF({
  cart,
  customer,
  subtotal,
  discount,
  discountAmount,
  taxRate,
  taxAmount,
  grandTotal,
  printRef,
}: any) {
  return (
    <div ref={printRef}>
      <h1>Invoice</h1>
      <p>Date: {new Date().toLocaleDateString()}</p>
      {customer && <p>Customer: {customer}</p>}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead>Qty</TableHead>
            <TableHead>Total</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {cart.map((c: any) => (
            <TableRow key={c.itemId}>
              <TableCell>{c.name}</TableCell>
              <TableCell>{c.quantity}</TableCell>
              <TableCell>
                ${(c.unitPrice * c.quantity).toFixed(2)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div>
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Discount: -${discountAmount.toFixed(2)}</p>
        <p>Tax: ${taxAmount.toFixed(2)}</p>
        <h3>Total: ${grandTotal.toFixed(2)}</h3>
      </div>
    </div>
  );
}