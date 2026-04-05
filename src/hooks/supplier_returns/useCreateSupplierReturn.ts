import { useState } from "react";
import { createSupplierReturnApi } from "@/api/supplier_returns/supplier_returns";
import {
  CreateSupplierReturnRequest,
  CreateSupplierReturnResponse,
} from "./types";

export function useCreateSupplierReturn() {
  const [loading, setLoading] = useState(false);

  const createSupplierReturn = async (
    payload: CreateSupplierReturnRequest
  ): Promise<CreateSupplierReturnResponse> => {
    try {
      setLoading(true);
      return await createSupplierReturnApi(payload);
    } finally {
      setLoading(false);
    }
  };

  return {
    createSupplierReturn,
    loading,
  };
}