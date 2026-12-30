import { useLayoutEffect, useRef, useState } from "react";

export default function useConversationScroll(lastMessage) {
  const scrollRef = useRef(null);
  const nearEnd = useRef(false);
  const [showJump, setShowJump] = useState(false);

  function jumpToLatest() {
    const view = scrollRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    view.scrollTo({
      top: view.scrollHeight,
      behavior: reduceMotion.matches ? "instant" : "smooth",
    });
  }

  useLayoutEffect(() => {
    const view = scrollRef.current;

    function trackPosition() {
      const remaining = view.scrollHeight - view.clientHeight - view.scrollTop;
      nearEnd.current = remaining < 72;
      setShowJump(!nearEnd.current);
    }

    // Sending is intentional. A delayed reply shouldn't interrupt earlier reading.
    if (lastMessage && (lastMessage.role === "user" || nearEnd.current)) {
      jumpToLatest();
    }
    trackPosition();
    view.addEventListener("scroll", trackPosition);

    // Keep the last line visible as the composer or keyboard changes height.
    let height = view.clientHeight;
    const observer = new ResizeObserver(() => {
      if (
        height !== view.clientHeight &&
        view.scrollTop > 0 &&
        nearEnd.current
      ) {
        view.scrollTop = view.scrollHeight;
      }
      height = view.clientHeight;
      trackPosition();
    });
    observer.observe(view);
    observer.observe(view.firstElementChild);

    return () => {
      view.removeEventListener("scroll", trackPosition);
      observer.disconnect();
    };
  }, [lastMessage]);

  return { scrollRef, showJump, jumpToLatest };
}
