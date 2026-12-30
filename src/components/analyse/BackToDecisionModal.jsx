import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function BackToDecisionModal({ open, onOpenChange, onDiscard }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Discard this analysis?</DialogTitle>
          <DialogDescription>
            You can’t reopen this analysis after leaving. You’ve used your free
            analysis, so you’ll need an account to start another.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>
            Keep reading
          </DialogClose>
          <Button
            type="button"
            className="bg-destructive text-background hover:bg-destructive/90"
            onClick={onDiscard}
          >
            <Trash2 />
            Discard analysis
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
