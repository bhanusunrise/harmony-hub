import { useEffect, useState } from "react";
import { getSupplierOrderPaymentsApi } from "@/api/supplier_orders/supplier_orders";
import { SupplierOrderPayment } from "../supplier_orders/types";

export function useSupplierOrderPayments(orderId?: number) {
  const [data, setData] = useState<SupplierOrderPayment[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchPayments = async () => {
    if (!orderId) return;

    setLoading(true);
    try {
      const res = await getSupplierOrderPaymentsApi(orderId);
      setData(res);
      console.log("Fetched payments:", res); // ✅ Debug log
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [orderId]);

  return { data, loading, refetch: fetchPayments };
}