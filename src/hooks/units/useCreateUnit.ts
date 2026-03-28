import { useState } from "react";
import { createUnitApi } from "@/api/units/units";
import { CreateUnitRequest, Unit } from "./types";

export function useCreateUnit() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createUnit = async (data: CreateUnitRequest): Promise<Unit[]> => {
    try {
      setLoading(true);
      const res = await createUnitApi(data);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to create unit");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createUnit, loading, error };
}