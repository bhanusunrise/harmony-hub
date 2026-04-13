import { useState } from "react";
import { refundSupplierReturnApi } from "@/api/supplier_returns/supplier_returns";
import type {
  RefundSupplierReturnRequest,
  RefundSupplierReturnResponse,
} from "./types";

export function useRefundSupplierReturn() {
  const [loading, setLoading] = useState(false);

  const refundSupplierReturn = async (
    id: number,
    payload: RefundSupplierReturnRequest
  ): Promise<RefundSupplierReturnResponse | null> => {
    try {
      setLoading(true);

      const res = await refundSupplierReturnApi(id, payload);

      return res;
    } catch (err) {
      console.error("Refund error:", err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    refundSupplierReturn,
    loading,
  };
}