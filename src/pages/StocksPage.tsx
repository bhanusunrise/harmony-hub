import { useState, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { inventoryItems } from "@/data/mock";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface StockItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minStock: number;
  location: string;
  status: string;
  stockLevel: number;
}

const stockData: StockItem[] = inventoryItems.map((item) => ({
  ...item,
  stockLevel: item.minStock > 0 ? Math.min((item.quantity / (item.minStock * 3)) * 100, 100) : 0,
}));

const columns: Column<StockItem>[] = [
  { key: "id", header: "ID", render: (s) => <span className="font-medium text-foreground">{s.id}</span> },
  { key: "name", header: "Item" },
  { key: "sku", header: "SKU", render: (s) => <span className="font-mono text-xs text-muted-foreground">{s.sku}</span> },
  { key: "category", header: "Category" },
  {
    key: "quantity",
    header: "Quantity",
    className: "text-right",
    render: (s) => <span className="tabular-nums font-semibold">{s.quantity.toLocaleString()}</span>,
  },
  {
    key: "minStock",
    header: "Min Stock",
    className: "text-right",
    render: (s) => <span className="tabular-nums text-muted-foreground">{s.minStock.toLocaleString()}</span>,
  },
  {
    key: "stockLevel",
    header: "Stock Level",
    render: (s) => (
      <div className="w-24">
        <Progress
          value={s.stockLevel}
          className="h-2"
        />
      </div>
    ),
  },
  { key: "location", header: "Warehouse" },
  { key: "status", header: "Status", render: (s) => <StatusBadge status={s.status} /> },
];

export default function StocksPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const categories = useMemo(() => [...new Set(stockData.map((s) => s.category))], []);

  const filtered = useMemo(() => {
    return stockData.filter((s) => {
      const matchesSearch =
        !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.sku.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === "all" || s.category === categoryFilter;
      const matchesStatus = statusFilter === "all" || s.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, categoryFilter, statusFilter]);

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Stocks" description="View inventory stock quantities and levels" />

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search items or SKU..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[160px]">
            <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="in-stock">In Stock</SelectItem>
            <SelectItem value="low-stock">Low Stock</SelectItem>
            <SelectItem value="out-of-stock">Out of Stock</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable data={filtered} columns={columns} />
    </div>
  );
}
