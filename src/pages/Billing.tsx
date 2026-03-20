import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddInvoiceDialog } from "@/components/AddInvoiceDialog";
import { invoices as initialInvoices } from "@/data/mock";
import type { Invoice } from "@/data/mock";

const columns: Column<Invoice>[] = [
  { key: 'id', header: 'Invoice', render: (i) => <span className="font-medium text-foreground">{i.id}</span> },
  { key: 'customer', header: 'Customer' },
  { key: 'items', header: 'Items', className: 'text-right' },
  { key: 'total', header: 'Amount', className: 'text-right', render: (i) => <span className="tabular-nums">${i.total.toLocaleString()}</span> },
  { key: 'issueDate', header: 'Issue Date' },
  { key: 'dueDate', header: 'Due Date' },
  { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} /> },
];

export default function Billing() {
  const [data, setData] = useState<Invoice[]>(initialInvoices);

  const handleAdd = (invoice: Omit<Invoice, 'id' | 'issueDate'>) => {
    const newInvoice: Invoice = {
      ...invoice,
      id: `INV-${2406 + data.length}`,
      issueDate: new Date().toISOString().split('T')[0],
    };
    setData((prev) => [newInvoice, ...prev]);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Billing"
        description="Manage invoices and payments"
        actions={<AddInvoiceDialog onAdd={handleAdd} />}
      />
      <DataTable data={data} columns={columns} />
    </div>
  );
}
