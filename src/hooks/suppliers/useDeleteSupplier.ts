import { useState } from "react";
import { deleteSupplierApi } from "@/api/suppliers/suppliers";
import { DeleteSupplierResponse } from "./types";

export function useDeleteSupplier() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteSupplier = async (
    payload: { id?: number; ids?: number[] }
  ): Promise<DeleteSupplierResponse> => {
    try {
      setLoading(true);
      const res = await deleteSupplierApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to delete supplier");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { deleteSupplier, loading, error };
}