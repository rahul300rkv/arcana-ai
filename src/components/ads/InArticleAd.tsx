import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ADSENSE_CLIENT_ID, loadAdsenseScript } from "@/lib/adsense";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

const DEFAULT_SLOT = "7537093674";

export function InArticleAd({
  slot = DEFAULT_SLOT,
  className = "",
}: {
  slot?: string;
  className?: string;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  if (!ADSENSE_CLIENT_ID) return null;

  return (
    <AdSlot
      key={pathname}
      client={ADSENSE_CLIENT_ID}
      slot={slot}
      className={className}
    />
  );
}

function AdSlot({
  client,
  slot,
  className,
}: {
  client: string;
  slot: string;
  className: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const [unfilled, setUnfilled] = useState(false);

  useEffect(() => {
    const ins = insRef.current;
    if (!ins) return;

    const mo = new MutationObserver(() => {
      if (ins.getAttribute("data-ad-status") === "unfilled") {
        setUnfilled(true);
      }
    });
    mo.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });

    let active = true;

    const pushAd = () => {
      if (pushedRef.current) return;
      pushedRef.current = true;
      void loadAdsenseScript().then(() => {
        if (!active) return;
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch {
          // Ad blocker or delayed script fill: gracefully ignore.
        }
      });
    };

    const el = containerRef.current;
    if (el && typeof IntersectionObserver !== "undefined") {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            pushAd();
            io.disconnect();
          }
        },
        { rootMargin: "350px 0px" },
      );
      io.observe(el);
      return () => {
        active = false;
        io.disconnect();
        mo.disconnect();
      };
    }

    pushAd();
    return () => {
      active = false;
      mo.disconnect();
    };
  }, []);

  if (unfilled) return null;

  return (
    <div
      ref={containerRef}
      className={`astro-ad-slot my-8 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] px-4 py-4 text-center ${className}`}
    >
      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground/55">
        Advertisement
      </p>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block", width: "100%", textAlign: "center" }}
        data-ad-layout="in-article"
        data-ad-format="fluid"
        data-ad-client={client}
        data-ad-slot={slot}
      />
    </div>
  );
}
