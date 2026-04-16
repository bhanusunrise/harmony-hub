import { useState } from "react";
import { deleteSupplierOrderApi } from "@/api/supplier_orders/supplier_orders";

export function useDeleteSupplierOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteSupplierOrder = async (id: number) => {
    try {
      setLoading(true);
      setError(null); // 🔥 reset

      const res = await deleteSupplierOrderApi(id);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to delete supplier order");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteSupplierOrder,
    loading,
    error,
  };
}