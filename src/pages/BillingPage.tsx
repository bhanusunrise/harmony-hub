/**
 * BillingPage
 * Displays sales invoices with preview, printing,
 * search, sorting, and pagination support.
 */

import { useState, useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { useSales } from "@/hooks/billing/useSales";
import { Sale } from "@/hooks/billing/types";

import BillPreview from "@/components/BillPreview";
import BillPDF from "@/components/BillPDF";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchToolbar } from "@/components/SearchToolBar";
import { Pagination } from "@/components/Pagination";

export default function BillingPage() {
  /**
   * Local search state (controlled input).
   */
  const [search, setSearch] = useState("");

  /**
   * Sales hook with query params.
   */
  const {
    data,
    count,
    params,
    setParams,
    error,
  } = useSales({
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
  });

  /**
   * Preview state.
   */
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  const printRef = useRef<HTMLDivElement>(null);

  /**
   * Open preview dialog.
   */
  const handlePreview = (sale: Sale) => {
    setSelectedSale(sale);
    setPreviewOpen(true);
  };

  /**
   * Handle search input.
   * Resets pagination when searching.
   */
  const handleSearch = (value: string) => {
    setSearch(value);

    setParams({
      q: value,
      offset: 0,
    });
  };

  /**
   * Handle sorting logic.
   */
  const handleSort = (column: string) => {
    setParams({
      order_by: column,
      order_dir:
        params.order_by === column && params.order_dir === "asc"
          ? "desc"
          : "asc",
      offset: 0,
    });
  };

  /**
   * Handle pagination change.
   */
  const handlePageChange = (page: number) => {
    const limit = params.limit || 10;

    setParams({
      offset: (page - 1) * limit,
    });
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
   * Table column configuration.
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
        center={
          <SearchToolbar
            value={search}
            onChange={handleSearch}
            placeholder="Search invoices..."
          />
        }
      />

      {/**
       * Error state.
       */}
      {error && <div className="text-red-500">{error}</div>}

      {/**
       * Data table with sorting.
       */}
      {!error && (
        <DataTable
          data={data}
          columns={columns}
          onSort={handleSort}
          sortBy={params.order_by}
          sortDir={params.order_dir}
        />
      )}

      {/**
       * Pagination component.
       */}
      <Pagination
        total={count}
        limit={params.limit || 10}
        offset={params.offset || 0}
        onChange={handlePageChange}
      />

      {/**
       * Hidden printable bill.
       */}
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

      {/**
       * Preview dialog.
       */}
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