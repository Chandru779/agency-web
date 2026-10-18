"use client";

import { useEffect } from "react";

import { track } from "@/lib/analytics";

const clickEvents = {
  contact_cta: "Contact CTA",
  mvp_offer_cta: "MVP offer",
  service_click: "Service",
} as const;

type ClickEvent = keyof typeof clickEvents;

function isClickEvent(value: string | undefined): value is ClickEvent {
  return value === "contact_cta" || value === "mvp_offer_cta" || value === "service_click";
}

export function AnalyticsEvents() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const element = event.target instanceof Element
        ? event.target.closest("[data-analytics]")
        : null;
      if (!(element instanceof HTMLElement)) return;
      const name = element.dataset.analytics;
      if (!isClickEvent(name)) return;
      const target = element.dataset.analyticsDetail;
      track(clickEvents[name], target ? { target } : undefined);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

export function TrackView({
  event,
  detail,
}: {
  event: string;
  detail?: string;
}) {
  useEffect(() => {
    track(event, detail ? { target: detail } : undefined);
  }, [event, detail]);

  return null;
}
