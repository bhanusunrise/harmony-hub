import { useEffect, useState } from "react";
import { getStockByBarcodeApi } from "@/api/stock_batches/stock_batches";
import {
  StockBatch,
  FetchStockByBarcodeParams,
} from "./types";

export function useStockByBarcode(
  params?: FetchStockByBarcodeParams
) {
  const [data, setData] = useState<StockBatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStockByBarcode = async () => {
    if (!params?.barcode) return;

    try {
      setLoading(true);

      const res = await getStockByBarcodeApi(params);

      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch stock by barcode");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockByBarcode();
  }, [JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchStockByBarcode,
  };
}