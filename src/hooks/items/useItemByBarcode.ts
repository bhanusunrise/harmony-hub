import { useState } from "react";
import { getItemByBarcodeApi } from "@/api/items/items";
import { Item } from "./types";

export function useItemByBarcode() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getItemByBarcode = async (barcode: string): Promise<Item | null> => {
    try {
      setLoading(true);
      const res = await getItemByBarcodeApi(barcode);
      return res;
    } catch (err: any) {
      setError(err.message || "Item not found");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    getItemByBarcode,
    loading,
    error,
  };
}