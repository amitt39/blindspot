import { useState } from "react";
import BlindspotMark from "@/components/shared/BlindspotMark";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function AuthRequiredModal({
  open,
  onOpenChange,
  description = "Log in or create a free account to save your analysis and ask follow-up questions.",
}) {
  const [notice, setNotice] = useState("");

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) setNotice("");
      }}
    >
      <DialogContent>
        <DialogHeader>
          <BlindspotMark className="mb-2 size-7" />
          <DialogTitle>Continue with Blindspot</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setNotice("Logging in is unavailable in this preview.")
            }
          >
            Log in
          </Button>
          <Button
            type="button"
            onClick={() =>
              setNotice("Account creation is unavailable in this preview.")
            }
          >
            Sign up
          </Button>
        </DialogFooter>
        <p
          role="status"
          className="-mt-2 text-sm text-muted-foreground empty:hidden"
        >
          {notice}
        </p>
      </DialogContent>
    </Dialog>
  );
}
