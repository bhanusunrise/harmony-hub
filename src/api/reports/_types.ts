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
// 🔍 PARAM TYPES PER REPORT
// =============================


export interface FetchInventoryReportParams extends ReportBaseParams {
  low_stock_only?: boolean;
}
