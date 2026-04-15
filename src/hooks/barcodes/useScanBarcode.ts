import { useState } from "react";
import { scanBarcodeApi } from "@/api/barcodes/barcodes";

export function useScanBarcode() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scan = async (value: string) => {
    try {
      setLoading(true);
      return await scanBarcodeApi({ value });
    } catch (err: any) {
      setError(err.message || "Scan failed");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { scan, loading, error };
}