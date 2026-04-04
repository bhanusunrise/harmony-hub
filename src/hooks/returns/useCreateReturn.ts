import { useState } from "react";
import { createReturnApi } from "@/api/returns/returns";
import { CreateReturnRequest, CreateReturnResponse } from "./types";

export function useCreateReturn() {
  const [loading, setLoading] = useState(false);

  const createReturn = async (
    payload: CreateReturnRequest
  ): Promise<CreateReturnResponse> => {
    try {
      setLoading(true);
      return await createReturnApi(payload);
    } finally {
      setLoading(false);
    }
  };

  return {
    createReturn,
    loading,
  };
}