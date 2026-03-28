import { useState } from "react";
import { getUnitByIdApi } from "@/api/units/units";
import { Unit } from "./types";

export function useUnitById() {
  const [data, setData] = useState<Unit | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUnit = async (id: number) => {
    try {
      setLoading(true);
      const res = await getUnitByIdApi(id);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch unit");
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchUnit };
}