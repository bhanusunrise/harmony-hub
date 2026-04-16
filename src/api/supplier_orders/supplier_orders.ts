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

// 🔹 CREATE SUPPLIER ORDER
export async function createSupplierOrderApi(
  data: CreateSupplierOrderRequest
): Promise<CreateSupplierOrderResponse> {
  return apiClient<CreateSupplierOrderResponse>("/supplier-orders", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 UPDATE SUPPLIER ORDER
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

// 🔹 FETCH SUPPLIER ORDERS
export async function getSupplierOrdersApi(
  params?: FetchSupplierOrdersParams
): Promise<FetchSupplierOrdersResponse> {
  const query = new URLSearchParams();

  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.offset) query.append("offset", String(params.offset));
  if (params?.order_dir) query.append("order_dir", params.order_dir);

  const queryString = query.toString();
  const url = queryString
    ? `/supplier-orders?${queryString}`
    : "/supplier-orders";

  return apiClient<FetchSupplierOrdersResponse>(url);
}

// 🔹 GET SINGLE ORDER
export async function getSupplierOrderByIdApi(
  id: number
): Promise<SupplierOrder> {
  return apiClient<SupplierOrder>(`/supplier-orders/${id}`);
}

// 🔹 DELETE ORDER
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

// 🔹 PAY SUPPLIER ORDER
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

// 🔹 GET PAYMENTS
export async function getSupplierOrderPaymentsApi(
  id: number
): Promise<SupplierOrderPayment[]> {
  return apiClient<SupplierOrderPayment[]>(
    `/supplier-orders/${id}/payments`
  );
}