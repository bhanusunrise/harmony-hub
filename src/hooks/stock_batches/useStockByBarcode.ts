import { useEffect, useState } from "react";
import { getStockByBarcodeApi } from "@/api/stock_batches/stock_batches";
import {
  StockBatch,
  FetchStockByBarcodeParams,
} from "./types";

// Fetch stock batches using barcode with search, sorting, and pagination support
export function useStockByBarcode(
  initialParams?: FetchStockByBarcodeParams
) {
  const [params, setParams] = useState<FetchStockByBarcodeParams>(
    initialParams || ({} as FetchStockByBarcodeParams)
  );

  const [data, setData] = useState<StockBatch[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStockByBarcode = async () => {
    // Do not call API if barcode is not provided
    if (!params?.barcode) return;

    try {
      setLoading(true);
      setError(null);

      const res = await getStockByBarcodeApi(params);

      // Extract standardized response
      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch stock by barcode");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockByBarcode();
  }, [params]);

  return {
    data,
    count,
    loading,
    error,
    params,
    setParams,
    refetch: fetchStockByBarcode,
  };
}