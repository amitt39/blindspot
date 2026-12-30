import {
  lazy,
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ArrowDown } from "lucide-react";
import {
  Navigate,
  useBeforeUnload,
  useBlocker,
  useLoaderData,
  useLocation,
  useNavigate,
  useRevalidator,
} from "react-router";
import AnalysisHeader from "@/components/analyse/AnalysisHeader";
import AnalysisMessage from "@/components/analyse/AnalysisMessage";
import BackToDecisionModal from "@/components/analyse/BackToDecisionModal";
import DecisionMessage from "@/components/analyse/DecisionMessage";
import FollowUpForm from "@/components/analyse/FollowUpForm";
import UserMessage from "@/components/analyse/UserMessage";
import AuthRequiredModal from "@/components/auth/AuthRequiredModal";
import { Button } from "@/components/ui/button";
import mockAnalysis from "@/data/mockAnalysis";
import useConversationScroll from "@/hooks/useConversationScroll";
import { discardGuestAnalysis } from "@/lib/guestAnalysis";

const AssistantMessage = lazy(
  () => import("@/components/analyse/AssistantMessage"),
);

export default function AnalysisResult() {
  const analysis = useLoaderData();
  const { state } = useLocation();

  if (analysis) return <AnalysisWorkspace input={analysis.input} />;
  if (state?.decisionKey && window.history.length > 1) return <ReturnToDecision />;
  return <Navigate to="/analyse" replace />;
}

// A reload or cached restore can lose the in-memory result. Reuse its form
// entry instead of replacing the result with a second copy of /analyse.
function ReturnToDecision() {
  const navigate = useNavigate();

  useEffect(() => {
    function handlePageShow(event) {
      if (event.persisted) navigate(-1);
    }

    const frame = requestAnimationFrame(() => navigate(-1));
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [navigate]);

  return null;
}

function AnalysisWorkspace({ input }) {
  const isAuthenticated = false;
  const blocker = useBlocker(!isAuthenticated);
  const navigate = useNavigate();
  const { revalidate } = useRevalidator();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const workspaceRef = useRef(null);
  const { scrollRef, showJump, jumpToLatest } = useConversationScroll(
    messages.at(-1),
  );

  useBeforeUnload((event) => {
    if (isAuthenticated || blocker.state === "proceeding") return;

    event.preventDefault();
    event.returnValue = true;
  });

  useEffect(() => {
    if (isAuthenticated) return;

    // A back-forward cache restore resumes the old page without running its loader.
    function handlePageShow(event) {
      if (!event.persisted) return;
      discardGuestAnalysis();
      revalidate();
    }

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [isAuthenticated, revalidate]);

  useLayoutEffect(() => {
    const workspace = workspaceRef.current;
    const viewport = window.visualViewport;
    if (!viewport) return;

    // Mobile keyboards can pan the visual viewport without resizing the layout.
    function fitViewport() {
      if (viewport.scale !== 1) return;
      workspace.style.maxHeight = viewport.height + "px";
      workspace.style.top = viewport.offsetTop + "px";
    }

    fitViewport();
    viewport.addEventListener("resize", fitViewport);
    viewport.addEventListener("scroll", fitViewport);
    return () => {
      viewport.removeEventListener("resize", fitViewport);
      viewport.removeEventListener("scroll", fitViewport);
    };
  }, []);

  function handleNewMessage(message) {
    setMessages((previous) => [...previous, message]);
    setLoading(true);
  }

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      const reply = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "**Important considerations**\n\n- Financial stability\n- Career opportunities",
        createdAt: new Date().toISOString(),
      };
      // Keep the conversation visible until the first Markdown reply is ready.
      startTransition(() => {
        setMessages((previous) => [...previous, reply]);
        setLoading(false);
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [loading]);

  function onAuthRequire() {
    if (!isAuthenticated) setShowModal(true);
  }

  function handleDiscard() {
    discardGuestAnalysis();
    blocker.proceed();
  }

  return (
    <div
      ref={workspaceRef}
      className="analysis-workspace fixed inset-0 grid max-h-dvh grid-cols-1 [container-type:size] grid-rows-[auto_minmax(0,1fr)_auto] bg-background text-foreground"
    >
      <title>Decision analysis · Blindspot</title>
      <button
        type="button"
        onClick={() => scrollRef.current.focus()}
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-2 focus:rounded-lg focus:bg-primary focus:p-3 focus:text-primary-foreground"
      >
        Skip to analysis
      </button>
      <AnalysisHeader onBack={() => navigate(-1)} onSave={onAuthRequire} />
      <main
        ref={scrollRef}
        aria-label="Analysis conversation"
        tabIndex={0}
        className="min-w-0 scroll-pt-5 scroll-pb-12 overflow-y-auto overscroll-contain [scrollbar-width:thin] lg:[scrollbar-gutter:stable_both-edges] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-9 px-4 pt-[min(5cqh,1.5rem)] pb-12 wrap-anywhere sm:gap-12 sm:px-6 sm:pt-[min(5cqh,2.5rem)]">
          <DecisionMessage input={input} />
          <AnalysisMessage result={mockAnalysis.result} />
          <div
            role="log"
            aria-label="Follow-up messages"
            className="space-y-7 empty:sr-only"
          >
            {messages.map((message) =>
              message.role === "user" ? (
                <UserMessage key={message.id}>
                  <p dir="auto">{message.content}</p>
                </UserMessage>
              ) : (
                <AssistantMessage key={message.id} content={message.content} />
              ),
            )}
            {loading && (
              <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-current motion-safe:animate-pulse"
                />
                Analysing…
              </p>
            )}
          </div>
        </div>
      </main>

      <div className="relative mx-auto w-full max-w-3xl px-4 pt-7 pb-[min(2cqh,1.25rem)] sm:px-6 lg:pt-3 [@container(height<20rem)]:pt-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-full h-10 bg-linear-to-t from-background from-50% to-transparent lg:h-12 [@container(height<20rem)]:hidden"
        />
        {showJump && (
          <Button
            type="button"
            aria-label="Jump to latest"
            title="Jump to latest"
            size="icon-lg"
            variant="outline"
            onClick={() => {
              scrollRef.current.focus({ preventScroll: true });
              jumpToLatest();
            }}
            className="absolute inset-x-0 -top-5 mx-auto cursor-pointer rounded-full bg-card text-card-foreground shadow-sm shadow-black/10 hover:bg-secondary focus-visible:ring-foreground/60 motion-reduce:transition-none
              after:absolute after:-inset-1 after:rounded-full lg:-top-9 dark:bg-card dark:shadow-black/30 dark:hover:bg-secondary [@container(height<20rem)]:hidden"
          >
            <ArrowDown className="size-4.5" />
          </Button>
        )}
        <FollowUpForm
          onSend={handleNewMessage}
          loading={loading}
          isAuthenticated={isAuthenticated}
          onAuthRequire={onAuthRequire}
        />
      </div>

      <AuthRequiredModal
        open={showModal && blocker.state === "unblocked"}
        onOpenChange={setShowModal}
      />
      <BackToDecisionModal
        open={blocker.state === "blocked"}
        onOpenChange={(open) => {
          if (!open && blocker.state === "blocked") blocker.reset();
        }}
        onDiscard={handleDiscard}
      />
    </div>
  );
}
