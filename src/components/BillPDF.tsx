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
  grandTotal,
  printRef,
}: any) {
  return (
    <div
      ref={printRef}
      className="w-full p-6 print:p-0"
      style={{ width: "100%" }}
    >
      {/* 🔥 PRINT STYLES */}
      <style>
        {`
          @media print {
            body {
              margin: 0;
            }
            table {
              width: 100% !important;
              border-collapse: collapse;
            }
            th, td {
              padding: 6px;
              text-align: right;
            }
          }
        `}
      </style>

      {/* 🔥 HEADER WITH RIGHT-ALIGNED DATE */}
      <div className="flex justify-between items-start mb-2">
        <h1 className="text-xl font-bold">Invoice</h1>
        <p className="text-right">
          Date: {new Date().toLocaleDateString()}
        </p>
      </div>

      {customer && <p>Customer: {customer}</p>}

      <Table className="mt-4 w-full">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[40%] text-left">Item</TableHead>
            <TableHead className="text-right w-[15%]">Qty</TableHead>
            <TableHead className="text-right w-[20%]">
              Unit Price (Rs.)
            </TableHead>
            <TableHead className="text-right w-[25%]">
              Total (Rs.)
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {/* ITEMS */}
          {cart.map((c: any) => (
            <TableRow key={`${c.itemId}-${c.unitPrice}`}>
              <TableCell className="text-left">{c.name}</TableCell>

              <TableCell className="text-right">
                {c.quantity}
              </TableCell>

              <TableCell className="text-right">
                {c.unitPrice.toFixed(2)}
              </TableCell>

              <TableCell className="text-right">
                {(c.unitPrice * c.quantity).toFixed(2)}
              </TableCell>
            </TableRow>
          ))}

          {/* SEPARATOR */}
          <TableRow>
            <TableCell colSpan={4}>
              <div className="border-t my-2"></div>
            </TableCell>
          </TableRow>

          {/* TOTALS */}
          <TableRow>
            <TableCell colSpan={3} className="text-right font-medium">
              Subtotal
            </TableCell>
            <TableCell className="text-right">
              {subtotal.toFixed(2)}
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell colSpan={3} className="text-right font-medium">
              Discount
            </TableCell>
            <TableCell className="text-right">
              ({discount.toFixed(2)})
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell colSpan={3} className="text-right font-bold">
              Total
            </TableCell>
            <TableCell className="text-right font-bold">
              {grandTotal.toFixed(2)}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}