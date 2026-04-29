import { apiClient } from "../client";
import {
  SupplierOrder,
  CreateSupplierOrderRequest,
  UpdateSupplierOrderRequest,
  FetchSupplierOrdersParams,
  FetchSupplierOrdersResponse,
  CreateSupplierOrderResponse,
  UpdateSupplierOrderResponse,
  DeleteSupplierOrderResponse,
  PaySupplierOrderRequest,
  PaySupplierOrderResponse,
  SupplierOrderPayment,
} from "./_types";

/**
 * Create a new supplier order.
 * Sends order details including items to the backend.
 */
export async function createSupplierOrderApi(
  data: CreateSupplierOrderRequest
): Promise<CreateSupplierOrderResponse> {
  return apiClient<CreateSupplierOrderResponse>("/supplier-orders", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Update an existing supplier order.
 * Replaces order details and optionally its items.
 */
export async function updateSupplierOrderApi(
  id: number,
  data: UpdateSupplierOrderRequest
): Promise<UpdateSupplierOrderResponse> {
  return apiClient<UpdateSupplierOrderResponse>(
    `/supplier-orders/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    }
  );
}

/**
 * Retrieve supplier orders with optional search, sorting, and pagination.
 * Query params:
 * - q: search keyword
 * - limit: number of records to return
 * - offset: number of records to skip
 * - order_by: column to sort by
 * - order_dir: asc or desc
 */
export async function getSupplierOrdersApi(
  params?: FetchSupplierOrdersParams
): Promise<FetchSupplierOrdersResponse> {
  /**
   * Serialize query parameters safely.
   * Ensures that numeric values such as 0 are not skipped.
   */
  const query = new URLSearchParams();

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        query.append(key, String(value));
      }
    });
  }

  const queryString = query.toString();

  const url = queryString
    ? `/supplier-orders?${queryString}`
    : "/supplier-orders";

  return apiClient<FetchSupplierOrdersResponse>(url);
}

/**
 * Retrieve a single supplier order by its identifier.
 */
export async function getSupplierOrderByIdApi(
  id: number
): Promise<SupplierOrder> {
  return apiClient<SupplierOrder>(`/supplier-orders/${id}`);
}

/**
 * Delete a supplier order by its identifier.
 */
export async function deleteSupplierOrderApi(
  id: number
): Promise<DeleteSupplierOrderResponse> {
  return apiClient<DeleteSupplierOrderResponse>(
    `/supplier-orders/${id}`,
    {
      method: "DELETE",
    }
  );
}

/**
 * Record a payment for a supplier order.
 */
export async function paySupplierOrderApi(
  id: number,
  payload: PaySupplierOrderRequest
): Promise<PaySupplierOrderResponse> {
  return apiClient<PaySupplierOrderResponse>(
    `/supplier-orders/${id}/pay`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
}

/**
 * Retrieve all payments related to a supplier order.
 */
export async function getSupplierOrderPaymentsApi(
  id: number
): Promise<SupplierOrderPayment[]> {
  return apiClient<SupplierOrderPayment[]>(
    `/supplier-orders/${id}/payments`
  );
}