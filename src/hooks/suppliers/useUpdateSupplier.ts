import { useState } from "react";
import { updateSupplierApi } from "@/api/suppliers/suppliers";
import { UpdateSupplierRequest, Supplier } from "./types";

export function useUpdateSupplier() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateSupplier = async (
    id: number,
    data: UpdateSupplierRequest
  ): Promise<Supplier[]> => {
    try {
      setLoading(true);
      const res = await updateSupplierApi(id, data);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to update supplier");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { updateSupplier, loading, error };
}