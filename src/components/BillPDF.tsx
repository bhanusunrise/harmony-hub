import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface BillPDFProps {
  cart: any[];
  customer?: string;
  subtotal: number;
  discount: number;
  grandTotal: number;
  date?: string;
  printRef?: React.RefObject<HTMLDivElement>;
}

export default function BillPDF({
  cart,
  customer,
  subtotal,
  discount,
  grandTotal,
  date,
  printRef,
}: BillPDFProps) {
  return (
    <div ref={printRef} className="w-full p-6 print:p-0">
      <style>
        {`
          @media print {
            body { margin: 0; }
            table { width: 100% !important; border-collapse: collapse; }
            th, td { padding: 6px; text-align: right; }
          }
        `}
      </style>

      {/* HEADER */}
      <div className="flex justify-between items-start mb-2">
        <h1 className="text-xl font-bold">Invoice</h1>
        <p>
          Date:{" "}
          {date
            ? new Date(date).toLocaleDateString()
            : new Date().toLocaleDateString()}
        </p>
      </div>

      {customer && <p>Customer: {customer}</p>}

      <Table className="mt-4 w-full">
        <TableHeader>
          <TableRow>
            <TableHead className="text-left">Item</TableHead>
            <TableHead className="text-right">Qty</TableHead>
            <TableHead className="text-right">Unit Price</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {cart.map((c: any) => (
            <TableRow key={`${c.itemId}-${c.unitPrice}`}>
              <TableCell className="text-left">{c.name}</TableCell>
              <TableCell>{c.quantity}</TableCell>
              <TableCell>{c.unitPrice.toFixed(2)}</TableCell>
              <TableCell>
                {(c.unitPrice * c.quantity).toFixed(2)}
              </TableCell>
            </TableRow>
          ))}

          <TableRow>
            <TableCell colSpan={4}>
              <div className="border-t my-2"></div>
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell colSpan={3} className="text-right">
              Subtotal
            </TableCell>
            <TableCell>{subtotal.toFixed(2)}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell colSpan={3} className="text-right">
              Discount
            </TableCell>
            <TableCell>({discount.toFixed(2)})</TableCell>
          </TableRow>

          <TableRow>
            <TableCell colSpan={3} className="text-right font-bold">
              Total
            </TableCell>
            <TableCell className="font-bold">
              {grandTotal.toFixed(2)}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}