import { useState } from "react";
import { approveSupplierReturnApi } from "@/api/supplier_returns/supplier_returns";
import { ApproveSupplierReturnResponse } from "./types";

export function useApproveSupplierReturn() {
  const [loading, setLoading] = useState(false);

  const approveSupplierReturn = async (
    id: number
  ): Promise<ApproveSupplierReturnResponse> => {
    try {
      setLoading(true);
      return await approveSupplierReturnApi(id);
    } finally {
      setLoading(false);
    }
  };

  return {
    approveSupplierReturn,
    loading,
  };
}