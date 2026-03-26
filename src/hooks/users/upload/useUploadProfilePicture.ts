import { useState } from "react";
import { uploadProfilePictureApi } from "@/api/users/users";
import { UploadProfilePictureResponse } from "@/api/users/_types";

export function useUploadProfilePicture() {
  const [loading, setLoading] = useState(false);

  const uploadProfilePicture = async (
    userId: number,
    file: File
  ): Promise<UploadProfilePictureResponse> => {
    try {
      setLoading(true);
      return await uploadProfilePictureApi(userId, file);
    } finally {
      setLoading(false);
    }
  };

  return { uploadProfilePicture, loading };
}