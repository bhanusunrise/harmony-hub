import { useState } from "react";
import { deleteSupplierReturnApi } from "@/api/supplier_returns/supplier_returns";
import { DeleteSupplierReturnResponse } from "./types";

export function useDeleteSupplierReturn() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteSupplierReturn = async (
    id: number
  ): Promise<DeleteSupplierReturnResponse | null> => {
    try {
      setLoading(true);
      const res = await deleteSupplierReturnApi(id);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to delete supplier return");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteSupplierReturn,
    loading,
    error,
  };
}