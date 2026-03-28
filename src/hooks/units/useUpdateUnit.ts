import { useState } from "react";
import { updateUnitApi } from "@/api/units/units";
import { UpdateUnitRequest, Unit } from "./types";

export function useUpdateUnit() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateUnit = async (
    id: number,
    data: UpdateUnitRequest
  ): Promise<Unit[]> => {
    try {
      setLoading(true);
      const res = await updateUnitApi(id, data);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to update unit");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { updateUnit, loading, error };
}