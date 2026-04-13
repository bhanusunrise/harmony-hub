import { useState } from "react";
import { createSaleApi } from "@/api/billing/bills";
import { CreateSaleRequest, CreateSaleResponse } from "./types";

export function useCreateSale() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSale = async (
    payload: CreateSaleRequest
  ): Promise<CreateSaleResponse> => {
    try {
      setLoading(true);
      const res = await createSaleApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to create sale");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    createSale,
    loading,
    error,
  };
}