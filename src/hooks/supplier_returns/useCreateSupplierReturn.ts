import { useState } from "react";
import { createSupplierReturnApi } from "@/api/supplier_returns/supplier_returns";
import {
  CreateSupplierReturnRequest,
  CreateSupplierReturnResponse,
} from "./types";

export function useCreateSupplierReturn() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSupplierReturn = async (
    payload: CreateSupplierReturnRequest
  ): Promise<CreateSupplierReturnResponse | null> => {
    try {
      setLoading(true);
      const res = await createSupplierReturnApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to create supplier return");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    createSupplierReturn,
    loading,
    error,
  };
}