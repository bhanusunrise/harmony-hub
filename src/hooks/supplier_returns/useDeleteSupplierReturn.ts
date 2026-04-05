import { useState } from "react";
import { deleteSupplierReturnApi } from "@/api/supplier_returns/supplier_returns";
import { DeleteSupplierReturnResponse } from "./types";

export function useDeleteSupplierReturn() {
  const [loading, setLoading] = useState(false);

  const deleteSupplierReturn = async (
    id: number
  ): Promise<DeleteSupplierReturnResponse> => {
    try {
      setLoading(true);
      return await deleteSupplierReturnApi(id);
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteSupplierReturn,
    loading,
  };
}