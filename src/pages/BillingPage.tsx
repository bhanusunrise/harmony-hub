/**
 * BillingPage
 * Displays sales invoices with preview, printing,
 * search, sorting, and pagination support.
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
  /**
   * Sales hook with query state.
   */
  const {
    data,
    count,
    loading,
    error,
    params,
    setParams,
  } = useSales({
    limit: 10,
    offset: 0,
  });

  const { toast } = useToast();

  /**
   * Preview state.
   */
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  const printRef = useRef<HTMLDivElement>(null);

  /**
   * Handle search input.
   * Resets pagination when searching.
   */
  const handleSearch = (value: string) => {
    setParams({
      q: value || undefined,
      offset: 0,
    });
  };

  /**
   * Handle sorting logic.
   */
  const handleSort = (column: string) => {
    if (params.order_by === column) {
      setParams({
        order_dir: params.order_dir === "asc" ? "desc" : "asc",
      });
    } else {
      setParams({
        order_by: column,
        order_dir: "asc",
      });
    }
  };

  /**
   * Handle pagination.
   */
  const currentPage = Math.floor((params.offset || 0) / (params.limit || 10));
  const totalPages = Math.ceil(count / (params.limit || 10));

  const handlePageChange = (page: number) => {
    setParams({
      offset: page * (params.limit || 10),
    });
  };

  /**
   * Open preview dialog.
   */
  const handlePreview = (sale: Sale) => {
    setSelectedSale(sale);
    setPreviewOpen(true);
  };

  /**
   * Convert sale items into BillPDF format.
   */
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

  /**
   * Table columns configuration.
   */
  const columns: Column<Sale>[] = [
    {
      key: "id",
      header: "Invoice",
      sortable: true,
      render: (s) => <span className="font-medium">INV-{s.id}</span>,
    },
    {
      key: "customer_name",
      header: "Customer",
      sortable: true,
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
      sortable: true,
      render: (s) => `LKR ${s.final_amount.toLocaleString()}`,
    },
    {
      key: "created_at",
      header: "Date",
      sortable: true,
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

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Billing"
        description="Manage invoices and payments"
        onSearch={handleSearch} // 🔥 Search integration
      />

      /**
       * Error state display.
       */
      {error && <div className="text-red-500">{error}</div>}

      /**
       * Data table with sorting.
       */
      {!error && (
        <DataTable
          data={data}
          columns={columns}
          onSort={handleSort}
          sortBy={params.order_by}
          sortDir={params.order_dir}
        />
      )}

      /**
       * Pagination controls.
       */
      {!error && totalPages > 1 && (
        <div className="flex items-center justify-between pt-4">
          <div className="text-sm text-muted-foreground">
            Showing{" "}
            {params.offset! + 1} to{" "}
            {Math.min(
              params.offset! + (params.limit || 10),
              count
            )}{" "}
            of {count} results
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 0}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </Button>

            <div className="flex items-center px-3 text-sm">
              {currentPage + 1} / {totalPages}
            </div>

            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages - 1}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      /**
       * Hidden printable content.
       */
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

      /**
       * Preview dialog.
       */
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