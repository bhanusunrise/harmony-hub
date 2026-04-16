// 🔹 BASE PARAMS (COMMON)
export interface ReportBaseParams {
  from_date?: string;
  to_date?: string;
  limit?: number;
  offset?: number;

  location_id?: number;
  item_id?: number;
  supplier_id?: number;
}

// =============================
// 📊 SALES REPORT
// =============================

export interface SalesReportItem {
  item_id: number;
  name: string;
  quantity: number;
  revenue: number;
  profit: number;
}

export interface SalesReportSaleItem {
  quantity: number;
  subtotal: number;
  stock_batches?: {
    purchase_price: number;
    selling_price: number;
    items?: {
      id: number;
      name: string;
    };
  };
}

export interface SalesReportSale {
  id: number;
  created_at: string;
  final_amount: number;
  sale_items?: SalesReportSaleItem[];
}

export interface SalesReportResponse {
  total_sales: number;
  total_profit: number;
  total_orders: number;
  data: SalesReportSale[];
}

// =============================
// 📦 INVENTORY REPORT
// =============================

export interface InventoryItem {
  id: number;
  quantity: number;
  min_stock?: number;

  items?: {
    id: number;
    name: string;
  };

  locations?: {
    id: number;
    name: string;
  };
}

export interface InventoryReportResponse {
  total_items: number;
  data: InventoryItem[];
}

// =============================
// 💰 FINANCIAL REPORT
// =============================

export interface Transaction {
  id: number;
  amount: number;
  type: string;
  created_at: string;
  description?: string;
}

export interface FinancialReportResponse {
  total_income: number;
  total_expense: number;
  net_profit: number;
  data: Transaction[];
}

// =============================
// 🔍 PARAM TYPES PER REPORT
// =============================

export interface FetchSalesReportParams extends ReportBaseParams {
  group_by?: "day" | "month" | "item" | "user";
}

export interface FetchInventoryReportParams extends ReportBaseParams {
  low_stock_only?: boolean;
}

export interface FetchFinancialReportParams extends ReportBaseParams {
  type?: "income" | "expense" | "all";
}