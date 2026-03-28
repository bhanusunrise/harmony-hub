import { useState } from "react";
import { updateLocationApi } from "@/api/locations/locations";
import { UpdateLocationRequest, Location } from "./types";
import { toast } from "sonner";

export function useUpdateLocation() {
  const [loading, setLoading] = useState(false);

  const updateLocation = async (
    id: number,
    payload: UpdateLocationRequest
  ): Promise<Location | null> => {
    try {
      setLoading(true);
      const res = await updateLocationApi(id, payload);
      toast.success("Location updated successfully");
      return res;
    } catch (err: any) {
      toast.error(err.message || "Failed to update location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    updateLocation,
    loading,
  };
}