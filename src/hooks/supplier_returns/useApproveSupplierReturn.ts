import { useState } from "react";
import { approveSupplierReturnApi } from "@/api/supplier_returns/supplier_returns";
import { ApproveSupplierReturnResponse } from "./types";

export function useApproveSupplierReturn() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const approveSupplierReturn = async (
    id: number
  ): Promise<ApproveSupplierReturnResponse | null> => {
    try {
      setLoading(true);
      const res = await approveSupplierReturnApi(id);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to approve supplier return");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    approveSupplierReturn,
    loading,
    error,
  };
}