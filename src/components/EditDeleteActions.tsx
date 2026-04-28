import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Pencil, Trash2 } from "lucide-react";

interface EditDeleteActionsProps {
  onEdit?: () => void;
  onDelete?: () => void;
  itemLabel?: string;
}

export function EditDeleteActions({
  onEdit,
  onDelete,
  itemLabel = "item",
}: EditDeleteActionsProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  // If no actions provided, render nothing
  if (!onEdit && !onDelete) return null;

  return (
    <div className="flex items-center gap-1">
      {/* Edit Button */}
      {onEdit && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
        >
          <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      )}

      {/* Delete Button */}
      {onDelete && (
        <>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              setConfirmOpen(true);
            }}
          >
            <Trash2 className="h-3.5 w-3.5 text-destructive" />
          </Button>

          <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <DialogContent className="sm:max-w-sm">
              <DialogHeader>
                <DialogTitle>Delete {itemLabel}?</DialogTitle>
                <DialogDescription>
                  This action cannot be undone.
                </DialogDescription>
              </DialogHeader>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setConfirmOpen(false)}
                >
                  Cancel
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => {
                    onDelete();
                    setConfirmOpen(false);
                  }}
                >
                  Delete
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
}