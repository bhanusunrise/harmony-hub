import { useState } from "react";
import { reduceInventoryApi } from "@/api/inventory/inventory";
import { ReduceInventoryRequest, Inventory } from "./types";
import { toast } from "sonner";

export function useReduceInventory() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reduceInventory = async (
    payload: ReduceInventoryRequest
  ): Promise<Inventory | null> => {
    try {
      setLoading(true);
      setError(null);

      const res = await reduceInventoryApi(payload);

      toast.success("Inventory reduced successfully");
      return res;
    } catch (err: any) {
      const message = err.message || "Failed to reduce inventory";
      setError(message);
      toast.error(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    reduceInventory,
    loading,
    error,
  };
}