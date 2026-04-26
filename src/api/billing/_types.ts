/**
 * Represents a basic item within a stock batch.
 */
export interface StockBatchItem {
  id: number;
  name: string;
}

/**
 * Represents stock batch details associated with a sale item.
 */
export interface StockBatch {
  selling_price: number;
  items?: StockBatchItem;
}

/**
 * Represents a single sale item.
 */
export interface SaleItem {
  id: number;
  stock_batch_id: number;
  quantity: number;
  subtotal: number;
  stock_batches?: StockBatch;
}

/**
 * Represents a sale record.
 */
export interface Sale {
  id: number;
  created_at: string;
  customer_name?: string;
  user_id?: number;
  total_amount: number;
  discount: number;
  final_amount: number;
  sale_items?: SaleItem[];
}

/**
 * Represents a transaction associated with a sale.
 */
export interface SaleTransaction {
  id: number;
  amount: number;
  created_at: string;
  to_account_id?: number;

  accounts?: {
    id: number;
    name: string;
    type: string;
  };
}

/**
 * Represents a single item in the create sale request.
 */
export interface CreateSaleItemRequest {
  stock_batch_id: number;
  quantity: number;
}

/**
 * Represents the payload required to create a sale.
 */
export interface CreateSaleRequest {
  customer_name?: string;
  user_id?: number;
  discount?: number;

  account_id?: number;

  items: CreateSaleItemRequest[];
}

/**
 * Represents the response returned after creating a sale.
 */
export interface CreateSaleResponse {
  success: boolean;
  sale: Sale;
  items: SaleItem[];
  payment: {
    paid: number;
    status: string;
  };
}

/**
 * Represents the response for fetching sales.
 * Includes total count for pagination support.
 */
export interface FetchSalesResponse {
  data: Sale[];
  count?: number;
}

/**
 * Represents the response returned after deleting a sale.
 */
export interface DeleteSaleResponse {
  message: string;
}