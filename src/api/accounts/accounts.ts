import { apiClient } from "../client";
import {
  Account,
  CreateAccountRequest,
  UpdateAccountRequest,
  FetchAccountsParams,
  FetchAccountsResponse,
  DeleteAccountResponse,
} from "./_types";

/*
  CREATE ACCOUNT
*/
export async function createAccountApi(
  data: CreateAccountRequest
): Promise<Account[]> {
  return apiClient<Account[]>("/accounts", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/*
  FETCH ACCOUNTS
  Supports search, pagination, and sorting.
  Ensures all valid query params are passed correctly, including 0 values.
*/
export async function getAccountsApi(
  params?: FetchAccountsParams
): Promise<FetchAccountsResponse> {
  const query = new URLSearchParams();

  if (params) {
    if (params.q !== undefined) query.append("q", params.q);
    if (params.limit !== undefined) query.append("limit", String(params.limit));
    if (params.offset !== undefined) query.append("offset", String(params.offset));
    if (params.order_by !== undefined) query.append("order_by", params.order_by);
    if (params.order_dir !== undefined) query.append("order_dir", params.order_dir);
  }

  const queryString = query.toString();
  const url = queryString ? `/accounts?${queryString}` : "/accounts";

  return apiClient<FetchAccountsResponse>(url);
}

/*
  GET SINGLE ACCOUNT
*/
export async function getAccountByIdApi(id: number): Promise<Account> {
  return apiClient<Account>(`/accounts/${id}`);
}

/*
  UPDATE ACCOUNT
*/
export async function updateAccountApi(
  id: number,
  data: UpdateAccountRequest
): Promise<Account[]> {
  return apiClient<Account[]>(`/accounts/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

/*
  DELETE ACCOUNT
  Supports single or multiple deletion.
*/
export async function deleteAccountApi(
  payload: { id?: number; ids?: number[] }
): Promise<DeleteAccountResponse> {
  return apiClient<DeleteAccountResponse>("/accounts", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });
}