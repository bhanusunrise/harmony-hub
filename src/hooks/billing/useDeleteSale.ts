import { useState } from "react";
import { deleteSaleApi } from "@/api/billing/bills";
import { DeleteSaleResponse } from "./types";

export function useDeleteSale() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteSale = async (id: number): Promise<DeleteSaleResponse> => {
    try {
      setLoading(true);
      return await deleteSaleApi(id);
    } catch (err: any) {
      setError(err.message || "Failed to delete sale");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteSale,
    loading,
    error,
  };
}