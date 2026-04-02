"use client";

import { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

interface BillPreviewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  title?: string;

  children: ReactNode; // Bill content (BillPDF)

  printRef?: React.RefObject<HTMLDivElement>;
}

export default function BillPreview({
  open,
  onOpenChange,
  title = "Bill Preview",
  children,
  printRef,
}: BillPreviewProps) {
  const handlePrint = () => {
    if (!printRef?.current) return;

    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice</title>
        </head>
        <body>
          ${printRef.current.innerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.print();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {/* Preview Content */}
        {children}

        {/* Actions */}
        <Button onClick={handlePrint}>
          <Printer className="h-4 w-4 mr-1.5" />
          Print
        </Button>
      </DialogContent>
    </Dialog>
  );
}