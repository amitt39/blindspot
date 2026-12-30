import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import BlindspotMark from "@/components/shared/BlindspotMark";

export default function AssistantMessage({ content }) {
  return (
    <article
      aria-label="Blindspot reply"
      className="flex items-start gap-3 sm:gap-4"
    >
      <BlindspotMark className="mt-1 size-5 shrink-0 sm:size-6" />
      <div
        className="prose min-w-0 max-w-none leading-relaxed text-foreground/85 dark:prose-invert
        prose-headings:mt-6 prose-headings:mb-2 prose-headings:leading-snug prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground
        prose-h1:text-xl prose-h2:text-lg prose-h3:text-base prose-p:my-3 prose-strong:font-semibold prose-strong:text-foreground
        prose-a:text-foreground prose-a:underline-offset-4 prose-blockquote:border-foreground/30 prose-blockquote:text-foreground/80
        prose-ul:my-3 prose-ol:my-3 prose-li:my-1 marker:text-muted-foreground
        prose-code:whitespace-pre-wrap prose-pre:bg-secondary prose-pre:text-secondary-foreground prose-table:table-fixed prose-th:text-foreground prose-img:rounded-lg
        [&>:first-child]:mt-0 [&>:last-child]:mb-0"
      >
        <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
      </div>
    </article>
  );
}
