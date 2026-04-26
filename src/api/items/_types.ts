// Description: Unit structure is now flattened from the view.
export interface Item {
  id: number;
  name: string;
  category: string;
  status: string;
  barcode?: string;
  unit_id: number;
  created_at: string;

  // Description: Flattened unit fields from items_view.
  unit_name: string;
  abbravation: string;
}

// Description: Create request payload.
export interface CreateItemRequest {
  name: string;
  category: string;
  status: string;
  barcode?: string;
  unit_id: number;
}

// Description: Update request payload.
export interface UpdateItemRequest {
  name?: string;
  category?: string;
  status?: string;
  barcode?: string;
  unit_id?: number;
}

// Description: Query parameters for fetching items.
export interface FetchItemsParams {
  q?: string;
  barcode?: string;
  limit?: number;
  offset?: number;

  // Description: Added unit_name for sorting support.
  order_by?:
    | "id"
    | "name"
    | "category"
    | "status"
    | "created_at"
    | "unit_name";

  order_dir?: "asc" | "desc";
}

// Description: Paginated response.
export interface FetchItemsResponse {
  count: number;
  data: Item[];
}

// Description: Delete response.
export interface DeleteItemResponse {
  message: string;
}