import { GetSupplierReturnsParams, getSupplierReturnsApi } from "@/api/supplier_returns/supplier_returns";
import { useState, useEffect } from "react";
import { SupplierReturnView } from "./types";

export function useSupplierReturns(
  initialParams?: GetSupplierReturnsParams
) {
  const [data, setData] = useState<SupplierReturnView[]>([]);
  const [count, setCount] = useState(0);

  const [params, setParams] =
    useState<GetSupplierReturnsParams>({
      limit: 10,
      offset: 0,
      order_by: "created_at",
      order_dir: "desc",
      ...initialParams,
    });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSupplierReturns = async (
    queryParams = params
  ) => {
    try {
      setLoading(true);

      const response =
        await getSupplierReturnsApi(queryParams);

      setData(response.data);
      setCount(response.count);
    } catch (err: any) {
      setError(
        err.message ||
          "Failed to fetch supplier returns"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSupplierReturns(params);
  }, [params]);

  return {
    data,
    count,
    loading,
    error,
    params,
    setParams,
    refetch: () => fetchSupplierReturns(params),
  };
}