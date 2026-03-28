import { useState } from "react";
import { updateItemApi } from "@/api/items/items";
import { UpdateItemRequest, Item } from "./types";

export function useUpdateItem() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateItem = async (
    id: number,
    data: UpdateItemRequest
  ): Promise<Item[] | null> => {
    try {
      setLoading(true);
      const res = await updateItemApi(id, data);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to update item");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    updateItem,
    loading,
    error,
  };
}