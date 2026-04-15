import { apiClient } from "../client";
import {
  Item,
  CreateItemRequest,
  UpdateItemRequest,
  FetchItemsParams,
  FetchItemsResponse,
  DeleteItemResponse,
} from "./_types";

// 🔹 CREATE ITEM
export async function createItemApi(
  data: CreateItemRequest
): Promise<Item[]> {
  return apiClient<Item[]>("/items", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 FETCH ITEMS
export async function getItemsApi(
  params?: FetchItemsParams
): Promise<FetchItemsResponse> {
  const query = new URLSearchParams();

  if (params?.q) query.append("q", params.q);
  if (params?.barcode) query.append("barcode", params.barcode); // ✅ NEW
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.offset) query.append("offset", String(params.offset));
  if (params?.order_by) query.append("order_by", params.order_by);
  if (params?.order_dir) query.append("order_dir", params.order_dir);

  const queryString = query.toString();
  const url = queryString ? `/items?${queryString}` : "/items";

  return apiClient<FetchItemsResponse>(url);
}

// 🔹 GET SINGLE ITEM
export async function getItemByIdApi(id: number): Promise<Item> {
  return apiClient<Item>(`/items/${id}`);
}

// 🔥 GET ITEM BY BARCODE (NEW - scanner ready)
export async function getItemByBarcodeApi(
  barcode: string
): Promise<Item> {
  return apiClient<Item>(`/items/barcode/${barcode}`);
}

// 🔹 UPDATE ITEM
export async function updateItemApi(
  id: number,
  data: UpdateItemRequest
): Promise<Item[]> {
  return apiClient<Item[]>(`/items/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// 🔹 DELETE ITEM
export async function deleteItemApi(
  payload: { id?: number; ids?: number[] }
): Promise<DeleteItemResponse> {
  return apiClient<DeleteItemResponse>("/items", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });
}