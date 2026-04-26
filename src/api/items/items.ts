import { apiClient } from "../client";
import {
  Item,
  CreateItemRequest,
  UpdateItemRequest,
  FetchItemsParams,
  FetchItemsResponse,
  DeleteItemResponse,
} from "./_types";

/**
 * Description: Create a new item.
 */
export async function createItemApi(
  data: CreateItemRequest
): Promise<Item[]> {
  return apiClient<Item[]>("/items", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Description: Fetch items with optional search, sorting, and pagination.
 * Notes:
 * - Preserves valid falsy values like 0.
 * - Fully compatible with backend query handling.
 */
export async function getItemsApi(
  params?: FetchItemsParams
): Promise<FetchItemsResponse> {
  const query = new URLSearchParams();

  if (params?.q) query.append("q", params.q);
  if (params?.barcode) query.append("barcode", params.barcode);

  // Important: allow 0 values
  if (params?.limit !== undefined)
    query.append("limit", String(params.limit));

  if (params?.offset !== undefined)
    query.append("offset", String(params.offset));

  if (params?.order_by)
    query.append("order_by", params.order_by);

  if (params?.order_dir)
    query.append("order_dir", params.order_dir);

  const queryString = query.toString();
  const url = queryString ? `/items?${queryString}` : "/items";

  return apiClient<FetchItemsResponse>(url);
}

/**
 * Description: Fetch a single item by ID.
 */
export async function getItemByIdApi(id: number): Promise<Item> {
  return apiClient<Item>(`/items/${id}`);
}

/**
 * Description: Fetch item by barcode.
 * Notes: Used for scanner-based workflows.
 */
export async function getItemByBarcodeApi(
  barcode: string
): Promise<Item> {
  return apiClient<Item>(`/items/barcode/${barcode}`);
}

/**
 * Description: Update an item.
 */
export async function updateItemApi(
  id: number,
  data: UpdateItemRequest
): Promise<Item[]> {
  return apiClient<Item[]>(`/items/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

/**
 * Description: Delete one or multiple items.
 */
export async function deleteItemApi(
  payload: { id?: number; ids?: number[] }
): Promise<DeleteItemResponse> {
  return apiClient<DeleteItemResponse>("/items", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });
}