import { useEffect, useState } from "react";
import {
  getLatestBarcodeApi,
  clearBarcodeApi,
} from "@/api/barcodes/barcodes";

export function useBarcodeScanner(interval = 1000) {
  const [barcode, setBarcode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchLatest = async () => {
    try {
      const res = await getLatestBarcodeApi();

      if (res.value) {
        setBarcode(res.value);

        // 🔥 clear after reading (prevents duplicates)
        await clearBarcodeApi();
      }
    } catch (err) {
      // silent fail (avoid UI spam)
    }
  };

  useEffect(() => {
    const timer = setInterval(fetchLatest, interval);
    return () => clearInterval(timer);
  }, []);

  return {
    barcode,
    setBarcode, // allow manual reset
  };
}