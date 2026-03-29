import { apiClient } from "../client";
import {
  Inventory,
  AddInventoryRequest,
  ReduceInventoryRequest,
} from "./_types";

// 🔹 ADD / UPSERT INVENTORY
export async function addInventoryApi(
  data: AddInventoryRequest
): Promise<Inventory> {
  return apiClient<Inventory>("/inventory/add", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 REDUCE INVENTORY
export async function reduceInventoryApi(
  data: ReduceInventoryRequest
): Promise<Inventory> {
  return apiClient<Inventory>("/inventory/reduce", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getInventoryApi(): Promise<any[]> {
  return apiClient<any[]>("/inventory");
}