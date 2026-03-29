import { useState } from "react";
import { addInventoryApi } from "@/api/inventory/inventory";
import { AddInventoryRequest, Inventory } from "./types";
import { toast } from "sonner";

export function useAddInventory() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addInventory = async (
    payload: AddInventoryRequest
  ): Promise<Inventory | null> => {
    try {
      setLoading(true);
      setError(null);

      const res = await addInventoryApi(payload);

      toast.success("Inventory updated successfully");
      return res;
    } catch (err: any) {
      const message = err.message || "Failed to update inventory";
      setError(message);
      toast.error(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    addInventory,
    loading,
    error,
  };
}