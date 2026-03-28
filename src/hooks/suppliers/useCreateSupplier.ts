import { useState } from "react";
import { createSupplierApi } from "@/api/suppliers/suppliers";
import { CreateSupplierRequest, Supplier } from "./types";

export function useCreateSupplier() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSupplier = async (
    data: CreateSupplierRequest
  ): Promise<Supplier[]> => {
    try {
      setLoading(true);
      const res = await createSupplierApi(data);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to create supplier");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createSupplier, loading, error };
}