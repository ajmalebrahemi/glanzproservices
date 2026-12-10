"use client";

import { Check, ChevronLeft, ChevronRight, Star } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import type { Review } from "@/content/reviews";
import { nextSlideshowOffset } from "@/lib/review-slideshow";
import {
  absoluteReviewLabel,
  relativeReviewLabel,
  reviewInitials,
  reviewNeedsToggle,
} from "@/lib/reviews";

const SLIDE_INTERVAL_MS = 6000;

function scrollByCard(scroller: HTMLUListElement, direction: 1 | -1) {
  const card = scroller.querySelector("li");
  if (!card) {
    return;
  }
  const styles = window.getComputedStyle(scroller);
  const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
  const delta = card.getBoundingClientRect().width + gap;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  scroller.scrollBy({
    left: direction * delta,
    behavior: reduce ? "auto" : "smooth",
  });
}

function carouselAlignment(count: number) {
  if (count <= 1) {
    return "sm:justify-center";
  }
  if (count === 2) {
    return "lg:justify-center";
  }
  return "";
}

function ReviewCard({
  review,
  onOpenChange,
}: {
  review: Review;
  onOpenChange: (id: string, open: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const absolute = absoluteReviewLabel(review.reviewedAt);
  const [when, setWhen] = useState(absolute);
  const canToggle = reviewNeedsToggle(review.quote);

  useEffect(() => {
    setWhen(relativeReviewLabel(review.reviewedAt, Date.now()) ?? absolute);
  }, [absolute, review.reviewedAt]);

  return (
    <article className="relative flex h-full flex-col border border-line bg-white px-6 pt-12 pb-7 text-center">
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-navy-950 font-display text-sm font-semibold tracking-wide text-white ring-2 ring-lime ring-offset-2 ring-offset-white"
      >
        {reviewInitials(review.name)}
      </div>
      <h3 className="font-display text-lg font-medium tracking-tight text-navy-950">
        {review.name}
      </h3>
      <p className="mt-1 text-sm text-muted">
        {when ? (
          <time dateTime={review.reviewedAt} title={absolute ?? undefined}>
            {when}
          </time>
        ) : null}
        {review.detail ? `${when ? " · " : ""}${review.detail}` : null}
      </p>
      <p className="mt-3 flex items-center justify-center gap-2">
        <span className="flex gap-0.5" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              className={index < review.rating ? "size-4 text-brass" : "size-4 text-line"}
              fill={index < review.rating ? "currentColor" : "none"}
              strokeWidth={1.25}
            />
          ))}
        </span>
        {review.source === "manual-verified" ? (
          <span className="grid size-4 place-items-center rounded-full bg-navy-950 text-white">
            <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
          </span>
        ) : (
          <span className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
            Beispiel
          </span>
        )}
        <span className="sr-only">
          {review.rating} von 5 Sternen,{" "}
          {review.source === "manual-verified" ? "geprüft" : "Beispiel"}
        </span>
      </p>
      <p
        className={`mt-4 text-base leading-relaxed text-navy-950 ${open ? "" : "line-clamp-5"}`}
      >
        {review.quote}
      </p>
      {canToggle ? (
        <button
          type="button"
          className="mt-auto pt-4 text-sm font-semibold text-navy-950 underline decoration-lime decoration-2 underline-offset-4"
          aria-expanded={open}
          onClick={() => {
            const next = !open;
            setOpen(next);
            onOpenChange(review.id, next);
          }}
        >
          {open ? "Weniger anzeigen" : "Mehr lesen"}
        </button>
      ) : null}
    </article>
  );
}

export function ReviewCarousel({ items }: { items: readonly Review[] }) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const heldRef = useRef(false);
  const openIdsRef = useRef(new Set<string>());
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);
  const [canSlide, setCanSlide] = useState(items.length > 1);
  const [userPaused, setUserPaused] = useState(false);
  const [reading, setReading] = useState(false);

  function onOpenChange(id: string, open: boolean) {
    if (open) {
      openIdsRef.current.add(id);
    } else {
      openIdsRef.current.delete(id);
    }
    setReading(openIdsRef.current.size > 0);
  }

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }

    function update() {
      const current = scrollerRef.current;
      if (!current) {
        return;
      }
      const overflow = current.scrollWidth > current.clientWidth + 4;
      setCanSlide(overflow);
      setCanPrev(current.scrollLeft > 4);
      setCanNext(current.scrollLeft + current.clientWidth < current.scrollWidth - 4);
    }

    update();
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    for (const child of scroller.children) {
      observer.observe(child);
    }
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const frame = window.requestAnimationFrame(update);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  useEffect(() => {
    if (userPaused || reading || !canSlide) {
      return;
    }
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.hidden || heldRef.current) {
        return;
      }
      const scroller = scrollerRef.current;
      const card = scroller?.querySelector("li");
      if (!scroller || !card) {
        return;
      }
      const styles = window.getComputedStyle(scroller);
      const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
      const next = nextSlideshowOffset(
        scroller.scrollLeft,
        scroller.clientWidth,
        scroller.scrollWidth,
        card.getBoundingClientRect().width + gap,
      );
      if (next === null) {
        return;
      }
      scroller.scrollTo({ left: next, behavior: "smooth" });
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [canSlide, items, reading, userPaused]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) {
      return;
    }
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(scroller, 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(scroller, -1);
    }
  }

  return (
    <div
      className="relative mt-14"
      role="region"
      aria-label="Bewertungen durchblättern"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => {
        heldRef.current = true;
      }}
      onMouseLeave={() => {
        heldRef.current = false;
      }}
      onFocus={() => {
        heldRef.current = true;
      }}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        const next = event.relatedTarget;
        if (next instanceof Node && event.currentTarget.contains(next)) {
          return;
        }
        heldRef.current = false;
      }}
    >
      {canPrev ? (
        <button
          type="button"
          className="absolute top-[calc(50%+1rem)] left-0 z-10 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-navy-950 shadow-[0_10px_24px_-16px_rgba(16,30,48,0.65)] transition-[border-color,background-color] hover:border-navy-950"
          aria-label="Vorherige Stimmen"
          onClick={() => {
            const scroller = scrollerRef.current;
            if (scroller) {
              scrollByCard(scroller, -1);
            }
          }}
        >
          <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      ) : null}
      <ul
        ref={scrollerRef}
        className={`flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pt-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${carouselAlignment(items.length)}`}
      >
        {items.map((review) => (
          <li
            key={review.id}
            className="w-full shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
          >
            <ReviewCard review={review} onOpenChange={onOpenChange} />
          </li>
        ))}
      </ul>
      {canNext ? (
        <button
          type="button"
          className="absolute top-[calc(50%+1rem)] right-0 z-10 grid size-11 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-navy-950 shadow-[0_10px_24px_-16px_rgba(16,30,48,0.65)] transition-[border-color,background-color] hover:border-navy-950"
          aria-label="Nächste Stimmen"
          onClick={() => {
            const scroller = scrollerRef.current;
            if (scroller) {
              scrollByCard(scroller, 1);
            }
          }}
        >
          <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      ) : null}
      {canSlide ? (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            className="text-sm font-semibold text-navy-950 underline decoration-lime decoration-2 underline-offset-4"
            aria-pressed={userPaused}
            onClick={() => setUserPaused((current) => !current)}
          >
            {userPaused ? "Fortsetzen" : "Anhalten"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
