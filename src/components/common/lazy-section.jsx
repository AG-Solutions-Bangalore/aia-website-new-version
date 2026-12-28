import {
  memo,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { isAuditBot, isBrowser, scheduleIdle } from "@/lib/prerender";

const SectionSkeleton = memo(function SectionSkeleton({ height, children = null }) {
  return (
    <div
      style={height ? { minHeight: height } : undefined}
      className="w-full"
      aria-hidden={children ? undefined : "true"}
    >
      {children}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-pulse">
        {!children && (
          <div className="mx-auto max-w-md space-y-2 mb-6">
            <div className="h-6 bg-slate-200 rounded w-3/4 mx-auto" />
            <div className="h-3.5 bg-slate-200/80 rounded w-1/2 mx-auto" />
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="h-36 bg-slate-200/80 rounded-lg" />
          <div className="h-36 bg-slate-200/80 rounded-lg hidden sm:block" />
          <div className="h-36 bg-slate-200/80 rounded-lg hidden lg:block" />
        </div>
      </div>
    </div>
  );
});

const LazySection = memo(function LazySection({
  children,
  rootMargin = "1000px 0px",
  minHeight = "200px",
  priority = false,
  preload = false,
  withQuery = false,
  QueryProvider,
  prerender = true,
  deferUntilIdle = false,
  idleDelay = 800,
  idleTimeout = 1500,
  mountOnInteraction = true,
  staticFallback = null,
}) {
  const shouldPrerender = Boolean(priority || (!preload && prerender !== false));
  const [canObserve, setCanObserve] = useState(
    shouldPrerender || !deferUntilIdle,
  );
  const [isVisible, setIsVisible] = useState(shouldPrerender);
  const [, startTransition] = useTransition();
  const [reservedHeight, setReservedHeight] = useState(preload ? undefined : minHeight);
  const ref = useRef(null);
  const [contentNode, setContentNode] = useState(null);
  const hasRendered = useRef(false);

  useEffect(() => {
    if (priority || shouldPrerender || !deferUntilIdle) {
      setCanObserve(true);
      return;
    }

    let started = false;
    const startObserving = () => {
      if (started) return;
      started = true;
      setCanObserve(true);
    };

    const cancelIdle = scheduleIdle(startObserving, {
      delay: idleDelay,
      timeout: idleTimeout,
    });

    if (!mountOnInteraction || !isBrowser) {
      return cancelIdle;
    }

    const interactionEvents = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"];
    interactionEvents.forEach((eventName) => {
      window.addEventListener(eventName, startObserving, {
        passive: true,
        once: true,
      });
    });

    return () => {
      cancelIdle();
      interactionEvents.forEach((eventName) => {
        window.removeEventListener(eventName, startObserving);
      });
    };
  }, [
    deferUntilIdle,
    idleDelay,
    idleTimeout,
    mountOnInteraction,
    priority,
    shouldPrerender,
  ]);

  useEffect(() => {
    if (priority || shouldPrerender || !canObserve) return;

    if (preload || !isBrowser || !("IntersectionObserver" in window)) {
      hasRendered.current = true;
      startTransition(() => setIsVisible(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRendered.current) {
          hasRendered.current = true;
          startTransition(() => setIsVisible(true));
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    const cancelBackgroundPreload =
      isBrowser && !isAuditBot()
        ? scheduleIdle(
            () => {
              if (!hasRendered.current) {
                hasRendered.current = true;
                startTransition(() => setIsVisible(true));
                observer.disconnect();
              }
            },
            { delay: 1800, timeout: 4000 },
          )
        : () => {};

    return () => {
      observer.disconnect();
      cancelBackgroundPreload();
    };
  }, [canObserve, preload, priority, rootMargin, shouldPrerender]);

  const handleContentRef = useCallback((node) => {
    setContentNode(node);
  }, []);

  useEffect(() => {
    if (!contentNode) return;

    const releaseIfReady = () => {
      if (contentNode.getBoundingClientRect().height > 0) {
        setReservedHeight(undefined);
        return true;
      }
      return false;
    };

    if (releaseIfReady()) return;

    if (!isBrowser || !("ResizeObserver" in window)) return;

    const resizeObserver = new ResizeObserver(() => {
      if (releaseIfReady()) {
        resizeObserver.disconnect();
      }
    });

    resizeObserver.observe(contentNode);
    return () => resizeObserver.disconnect();
  }, [contentNode]);

  const content =
    withQuery && QueryProvider ? (
      <QueryProvider>{children}</QueryProvider>
    ) : (
      children
    );

  return (
    <div
      ref={ref}
      style={reservedHeight ? { minHeight: reservedHeight } : undefined}
    >
      {isVisible ? (
        <Suspense
          fallback={
            <SectionSkeleton height={reservedHeight}>
              {staticFallback}
            </SectionSkeleton>
          }
        >
          <div ref={preload ? undefined : handleContentRef}>{content}</div>
        </Suspense>
      ) : (
        <SectionSkeleton height={reservedHeight}>{staticFallback}</SectionSkeleton>
      )}
    </div>
  );
});

export default LazySection;
