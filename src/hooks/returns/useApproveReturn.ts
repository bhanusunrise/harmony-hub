import { useState } from "react";
import { approveReturnApi } from "@/api/returns/returns";

export function useApproveReturn() {
  const [loading, setLoading] = useState(false);

  const approveReturn = async (id: number) => {
    try {
      setLoading(true);
      return await approveReturnApi(id);
    } finally {
      setLoading(false);
    }
  };

  return { approveReturn, loading };
}