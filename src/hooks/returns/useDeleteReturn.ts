import { useState } from "react";
import { deleteReturnApi } from "@/api/returns/returns";

export function useDeleteReturn() {
  const [loading, setLoading] = useState(false);

  const deleteReturn = async (id: number): Promise<void> => {
    try {
      setLoading(true);
      await deleteReturnApi(id);
    } finally {
      setLoading(false);
    }
  };

  return { deleteReturn, loading };
}