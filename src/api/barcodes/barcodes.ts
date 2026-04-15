import { apiClient } from "../client";
import {
  ScanBarcodeRequest,
  ScanBarcodeResponse,
  GetLatestBarcodeResponse,
  ClearBarcodeResponse,
} from "./_types";

// 🔹 MOBILE → SEND SCAN (optional if frontend uses it)
export async function scanBarcodeApi(
  data: ScanBarcodeRequest
): Promise<ScanBarcodeResponse> {
  return apiClient<ScanBarcodeResponse>("/barcode/scan", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔥 GET LATEST BARCODE
export async function getLatestBarcodeApi(): Promise<GetLatestBarcodeResponse> {
  return apiClient<GetLatestBarcodeResponse>("/barcode/latest");
}

// 🔥 CLEAR BARCODE
export async function clearBarcodeApi(): Promise<ClearBarcodeResponse> {
  return apiClient<ClearBarcodeResponse>("/barcode/clear", {
    method: "DELETE",
  });
}