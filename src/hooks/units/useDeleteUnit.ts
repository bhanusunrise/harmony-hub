import { useState } from "react";
import { deleteUnitApi } from "@/api/units/units";
import { DeleteUnitResponse } from "./types";

export function useDeleteUnit() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteUnit = async (
    payload: { id?: number; ids?: number[] }
  ): Promise<DeleteUnitResponse> => {
    try {
      setLoading(true);
      const res = await deleteUnitApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to delete unit");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { deleteUnit, loading, error };
}