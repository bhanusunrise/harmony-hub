import { useState } from "react";
import { createItemApi } from "@/api/items/items";
import { CreateItemRequest, Item } from "./types";

export function useCreateItem() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createItem = async (data: CreateItemRequest): Promise<Item[] | null> => {
    try {
      setLoading(true);
      const res = await createItemApi(data);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to create item");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    createItem,
    loading,
    error,
  };
}