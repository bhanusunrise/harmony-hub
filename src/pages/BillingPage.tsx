/**
 * BillingPage
 * Page for viewing and managing sales invoices with preview and print support.
 */

import { useState, useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { useToast } from "@/hooks/use-toast";
import { useSales } from "@/hooks/billing/useSales";
import { Sale } from "@/hooks/billing/types";

import BillPreview from "@/components/BillPreview";
import BillPDF from "@/components/BillPDF";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BillingPage() {
  // State
  const { data, loading, error } = useSales();
  const { toast } = useToast();

  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  const printRef = useRef<HTMLDivElement>(null);

  // Handlers

  // Open preview dialog for selected sale
  const handlePreview = (sale: Sale) => {
    setSelectedSale(sale);
    setPreviewOpen(true);
  };

  // Convert sale items into cart format used by BillPDF
  const mapSaleToCart = (sale: Sale) => {
    return (
      sale.sale_items?.map((item) => ({
        itemId: String(item.stock_batch_id),
        name: item.stock_batches?.items?.name || "Unknown Item",
        unitPrice: item.stock_batches?.selling_price || 0,
        quantity: item.quantity,
        sku: "-",
        unitName: "",
      })) || []
    );
  };

  // Table configuration
  const columns: Column<Sale>[] = [
    {
      key: "id",
      header: "Invoice",
      render: (s) => <span className="font-medium">INV-{s.id}</span>,
    },
    {
      key: "customer_name",
      header: "Customer",
      render: (s) => s.customer_name || "Walk-in",
    },
    {
      key: "sale_items",
      header: "Items",
      className: "text-right",
      render: (s) => s.sale_items?.length || 0,
    },
    {
      key: "final_amount",
      header: "Amount",
      className: "text-right",
      render: (s) => `LKR ${s.final_amount.toLocaleString()}`,
    },
    {
      key: "created_at",
      header: "Date",
      render: (s) =>
        new Date(s.created_at).toLocaleDateString(),
    },
    {
      key: "status",
      header: "Status",
      render: () => <StatusBadge status="paid" />,
    },
    {
      key: "actions",
      header: "",
      render: (s) => (
        <div className="flex gap-2">
          <Button
            onClick={() => handlePreview(s)}
            variant="ghost"
            size="icon"
            className="h-8 w-8"
          >
            <Eye className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
        </div>
      ),
    },
  ];

  // UI Sections
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Billing"
        description="Manage invoices and payments"
      />

      {/* Error state */}
      {error && <div className="text-red-500">{error}</div>}

      {/* Data table handles loading internally */}
      {!error && (
        <DataTable data={data} columns={columns} />
      )}

      {/* Hidden printable content */}
      {selectedSale && (
        <div className="hidden">
          <BillPDF
            cart={mapSaleToCart(selectedSale)}
            customer={selectedSale.customer_name || ""}
            subtotal={selectedSale.total_amount}
            discount={selectedSale.discount}
            grandTotal={selectedSale.final_amount}
            date={selectedSale.created_at}
            printRef={printRef}
          />
        </div>
      )}

      {/* Preview dialog */}
      <BillPreview
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        printRef={printRef}
      >
        {selectedSale && (
          <BillPDF
            cart={mapSaleToCart(selectedSale)}
            customer={selectedSale.customer_name || ""}
            subtotal={selectedSale.total_amount}
            discount={selectedSale.discount}
            grandTotal={selectedSale.final_amount}
            date={selectedSale.created_at}
          />
        )}
      </BillPreview>
    </div>
  );
}