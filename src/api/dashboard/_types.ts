// 🔹 MOST / LEAST SOLD ITEM
export interface DashboardItemStat {
  item_id: number;
  name: string;
  sold: number;
}

// 🔹 SALE ITEM (nested)
export interface SaleItem {
  id: number;
  quantity: number;
  subtotal: number;
  stock_batches?: {
    id: number;
    selling_price: number;
    items?: {
      id: number;
      name: string;
    };
  };
}

// 🔹 SALE (RECENT BILL)
export interface Sale {
  id: number;
  created_at: string;
  customer_name?: string;
  total_amount: number;
  discount: number;
  final_amount: number;
  sale_items?: SaleItem[];
}

// 🔹 RETURN ITEM
export interface ReturnItem {
  id: number;
  quantity: number;
  unit_price: number;
  items?: {
    id: number;
    name: string;
  };
}

// 🔹 BILL RETURN
export interface BillReturn {
  id: number;
  created_at: string;
  customer_name?: string;
  total_amount: number;
  status: string;
  return_items?: ReturnItem[];
}

// 🔹 SUPPLIER RETURN
export interface SupplierReturn {
  id: number;
  created_at: string;
  total_amount: number;
  status: string;
  supplier_return_items?: ReturnItem[];
}

// 🔹 DASHBOARD RESPONSE
export interface DashboardResponse {
  total_orders: number;
  total_supplier_returns: number;
  total_bill_returns: number;

  most_sold_items: DashboardItemStat[];
  least_sold_items: DashboardItemStat[];

  recent_bills: Sale[];
  recent_supplier_returns: SupplierReturn[];
  recent_bill_returns: BillReturn[];

  total_active_accounts: number;

  total_income: number;
  total_expenses: number;
  total_profit: number;
}

// 🔹 FETCH PARAMS
export interface FetchDashboardParams {
  from_date?: string;
  to_date?: string;
  limit?: number;
}