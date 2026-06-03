import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InventoryReportPrintProps {
  lowStockOnly: boolean;
  data: any[];
}

export default function InventoryReportPrint({
  lowStockOnly,
  data,
}: InventoryReportPrintProps) {
  const handlePrint = () => {
    const reportTitle = lowStockOnly
      ? "LOW STOCK INVENTORY REPORT"
      : "INVENTORY REPORT";

    const rows = data
      .map((item) => {
        const qty = Number(item.quantity ?? 0);
        const min = Number(item.min_stock ?? 0);

        let status = "In Stock";

        if (qty <= 0) {
          status = "Out of Stock";
        } else if (qty <= min) {
          status = "Low Stock";
        }

        return `
          <tr>
            <td>${item.items?.name ?? "-"}</td>
            <td>${item.locations?.name ?? "-"}</td>
            <td>${qty.toLocaleString()}</td>
            <td>${min.toLocaleString()}</td>
            <td>${status}</td>
            <td>${new Date(item.created_at).toLocaleDateString()}</td>
          </tr>
        `;
      })
      .join("");

    const printWindow = window.open("", "_blank");

    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${reportTitle}</title>

        <style>
          @page {
            size: A4 portrait;
            margin: 15mm;
          }

          body {
            font-family: Arial, sans-serif;
            color: #000;
          }

          h1 {
            text-align: center;
            margin-bottom: 24px;
            font-size: 22px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 12px;
          }

          th,
          td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;
          }

          th {
            background: #f3f4f6;
          }

          .generated {
            margin-top: 20px;
            font-size: 11px;
            text-align: right;
          }
        </style>
      </head>

      <body>
        <h1>${reportTitle}</h1>

        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Location</th>
              <th>Stock</th>
              <th>Min Stock</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>

          <tbody>
            ${rows}
          </tbody>
        </table>

        <div class="generated">
          Generated: ${new Date().toLocaleString()}
        </div>
      </body>
      </html>
    `);

    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
    }, 300);
  };

  return (
    <Button onClick={handlePrint} variant="outline">
      <Printer className="h-4 w-4 mr-2" />
      Download PDF
    </Button>
  );
}