import { useEffect, useState } from "react";
import { getFinancialReportApi } from "@/api/reports/reports";
import {
  FinancialReportResponse,
  FetchFinancialReportParams,
} from "./types";

export function useFinancialReport(params?: FetchFinancialReportParams) {
  const [data, setData] = useState<FinancialReportResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFinancialReport = async () => {
    try {
      setLoading(true);
      const res: FinancialReportResponse =
        await getFinancialReportApi(params);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch financial report");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFinancialReport();
  }, [JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchFinancialReport,
  };
}