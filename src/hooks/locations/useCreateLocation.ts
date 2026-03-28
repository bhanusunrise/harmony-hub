import { useState } from "react";
import { createLocationApi } from "@/api/locations/locations";
import { CreateLocationRequest, Location } from "./types";
import { toast } from "sonner";

export function useCreateLocation() {
  const [loading, setLoading] = useState(false);

  const createLocation = async (
    payload: CreateLocationRequest
  ): Promise<Location | null> => {
    try {
      setLoading(true);
      const res = await createLocationApi(payload);
      toast.success("Location created successfully");
      return res;
    } catch (err: any) {
      toast.error(err.message || "Failed to create location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    createLocation,
    loading,
  };
}