"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Trash2 } from "lucide-react";
import { deleteSummary } from "@/action/summary-actions";
import { toast } from "@/hooks/use-toast";

interface DeleteButtonProps {
  summaryId: string;
}

export default function DeleteButton({ summaryId }: DeleteButtonProps) {
  const [open, setOpen] = useState(false);

  const handleDelete = async () => {
    const result = await deleteSummary({ summaryId });

    if (!result?.success) {
      toast({
        title: "Error",
        description: "Failed to delete summary",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Deleted",
        description: "Summary has been deleted successfully.",
      });
    }

    setOpen(false);
  };

  return (
    <>
      {/* Trigger Button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={(e) => {
          e.preventDefault(); // Prevent navigation if inside a Link
          setOpen(true);
        }}
        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
        title="Delete"
      >
        <Trash2 className="h-4 w-4" />
        <span className="sr-only">Delete</span>
      </Button>

      {/* Confirmation Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete the
              item.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              className="bg-gradient-to-r from-blue-500 via-teal-500 to-yellow-400 
                         hover:from-blue-600 hover:via-teal-600 hover:to-yellow-500 
                         text-white shadow-md"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
