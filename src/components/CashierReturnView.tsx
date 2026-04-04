"use client";

import { AddReturnDialog } from "@/components/AddReturnDialog";

interface Props {
  onAdd: (data: any) => void;
}

export function CashierReturnView({ onAdd }: Props) {
  return (
    <div className="border rounded-lg p-6 space-y-4 bg-muted/30">
      <h2 className="text-lg font-semibold">
        Create Return
      </h2>

      <p className="text-sm text-muted-foreground">
        You can submit return requests. Admin will review and approve.
      </p>

      <AddReturnDialog onAdd={onAdd} />
    </div>
  );
}