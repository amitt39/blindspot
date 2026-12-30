import { useState } from "react";
import { ArrowUp, LoaderCircle, LockKeyhole } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function FollowUpForm({
  onSend,
  loading,
  isAuthenticated,
  onAuthRequire,
}) {
  const [message, setMessage] = useState("");
  const content = message.trim();

  function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;
    if (!isAuthenticated) {
      onAuthRequire();
      return;
    }
    if (!content) return;

    onSend({
      id: crypto.randomUUID(),
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    });
    setMessage("");
  }

  function handleKeyDown(event) {
    if (
      event.nativeEvent.isComposing ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    ) {
      return;
    }

    if (!isAuthenticated) {
      if (event.key.length === 1 || event.key === "Enter") {
        event.preventDefault();
        onAuthRequire();
      }
    } else if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form.requestSubmit();
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Follow-up">
      <div
        data-guest={!isAuthenticated || undefined}
        className="flex items-end gap-2 rounded-3xl border border-foreground/45 bg-card p-2 ps-4 shadow-sm shadow-foreground/5 sm:p-2.5 sm:ps-5
          focus-within:border-foreground focus-within:ring-3 focus-within:ring-foreground/10 hover:border-foreground/65 motion-safe:transition-colors
          [@container(height<20rem)]:data-guest:hidden"
      >
        <label htmlFor="follow-up" className="sr-only">
          Ask a follow-up question
        </label>
        <Textarea
          id="follow-up"
          name="follow-up"
          rows={1}
          placeholder="Ask a follow-up question…"
          aria-describedby={isAuthenticated ? undefined : "guest-hint"}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onClick={isAuthenticated ? undefined : onAuthRequire}
          readOnly={!isAuthenticated}
          onKeyDown={handleKeyDown}
          className="max-h-[min(8lh,25cqh)] min-h-10 min-w-0 resize-none overscroll-contain rounded-none border-0 bg-transparent px-0 py-2 text-base leading-6 read-only:cursor-pointer focus-visible:ring-0 md:text-base dark:bg-transparent"
        />
        <Button
          type="submit"
          size="icon-lg"
          aria-label={loading ? "Waiting for reply" : "Send follow-up"}
          className="size-10 cursor-pointer rounded-full focus-visible:ring-foreground/60 disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-100 motion-reduce:transition-none"
          disabled={!isAuthenticated || loading || !content}
        >
          {loading ? (
            <LoaderCircle className="size-5 motion-safe:animate-spin" />
          ) : (
            <ArrowUp className="size-5" />
          )}
        </Button>
      </div>
      {!isAuthenticated && (
        <p
          id="guest-hint"
          className="mt-2 text-center text-xs leading-5 text-balance text-muted-foreground sm:text-[0.8125rem] [@container(height<20rem)]:mt-0"
        >
          <LockKeyhole
            aria-hidden="true"
            className="me-1.5 inline size-3.5 align-[-0.125rem]"
          />
          <button
            type="button"
            onClick={onAuthRequire}
            className="min-h-6 cursor-pointer rounded-sm font-semibold text-foreground underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Log in
          </button>{" "}
          to save and ask follow-ups.
        </p>
      )}
    </form>
  );
}
