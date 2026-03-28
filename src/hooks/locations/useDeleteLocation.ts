import { useState } from "react";
import { deleteLocationApi } from "@/api/locations/locations";
import { DeleteLocationResponse } from "./types";
import { toast } from "sonner";

export function useDeleteLocation() {
  const [loading, setLoading] = useState(false);

  const deleteLocation = async (
    payload: { id?: number; ids?: number[] }
  ): Promise<DeleteLocationResponse | null> => {
    try {
      setLoading(true);
      const res = await deleteLocationApi(payload);
      toast.success("Location(s) deleted successfully");
      return res;
    } catch (err: any) {
      toast.error(err.message || "Failed to delete location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteLocation,
    loading,
  };
}