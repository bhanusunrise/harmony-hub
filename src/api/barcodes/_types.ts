export interface ScanBarcodeRequest {
  value: string;
}

export interface ScanBarcodeResponse {
  success: boolean;
  value: string;
}

export interface GetLatestBarcodeResponse {
  value: string | null;
}

export interface ClearBarcodeResponse {
  success: boolean;
}