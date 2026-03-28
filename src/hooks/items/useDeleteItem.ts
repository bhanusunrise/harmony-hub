import { useState } from "react";
import { deleteItemApi } from "@/api/items/items";
import { DeleteItemResponse } from "./types";

export function useDeleteItem() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteItem = async (
    payload: { id?: number; ids?: number[] }
  ): Promise<DeleteItemResponse | null> => {
    try {
      setLoading(true);
      const res = await deleteItemApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to delete item");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteItem,
    loading,
    error,
  };
}