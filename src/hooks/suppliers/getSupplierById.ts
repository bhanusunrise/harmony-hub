import { useEffect, useState } from "react";
import { getSupplierByIdApi } from "@/api/suppliers/suppliers";
import { Supplier } from "./types";

export function GetSupplierById(id: number | null) {
  const [data, setData] = useState<Supplier | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSupplier = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const res = await getSupplierByIdApi(id);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch supplier");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSupplier();
  }, [id]);

  return { data, loading, error, refetch: fetchSupplier };
}