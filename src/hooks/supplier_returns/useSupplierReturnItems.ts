import { useState } from "react";
import { getSupplierReturnItemsApi } from "@/api/supplier_returns/supplier_returns";
import {
  SupplierReturnItem,
  FetchSupplierReturnItemsResponse,
} from "./types";

export function useSupplierReturnItems() {
  const [data, setData] = useState<SupplierReturnItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchItems = async (id: number) => {
    try {
      setLoading(true);
      const res: FetchSupplierReturnItemsResponse =
        await getSupplierReturnItemsApi(id);
      setData(res);
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    fetchItems,
  };
}