// hooks/users/useUpdateProfile.ts
import { useState } from "react";
import { updateProfileApi } from "@/api/users/users";
import { UpdateProfileRequest } from "@/api/users/_types";

export function useUpdateProfile() {
  const [loading, setLoading] = useState(false);

  const updateProfile = async (data: UpdateProfileRequest) => {
    try {
      setLoading(true);
      return await updateProfileApi(data);
    } finally {
      setLoading(false);
    }
  };

  return { updateProfile, loading };
}