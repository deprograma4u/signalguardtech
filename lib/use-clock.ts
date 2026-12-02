"use client";

import { useSyncExternalStore } from "react";

/*
 * One shared clock for every CameraFeedTile on the page, ticking once a minute
 * (timestamps show HH:MM only).
 *
 * - Returns null on the server and during hydration: with Cache Components,
 *   reading the current time while prerendering is a build error.
 * - Starts only once the browser is idle (requestIdleCallback), so it never
 *   competes with hydration or the first paint.
 * - Ticks are aligned to the start of each minute so the time changes on time.
 */
let now: number | null = null;
let idleHandle: number | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

function emit() {
  now = Date.now();
  listeners.forEach((l) => l());
}

function tick() {
  emit();
  // Next tick at the start of the next minute
  timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
}

function start() {
  if (typeof window.requestIdleCallback === "function") {
    idleHandle = window.requestIdleCallback(
      () => {
        idleHandle = null;
        tick();
      },
      { timeout: 4000 },
    );
  } else {
    // Safari has no requestIdleCallback
    timer = setTimeout(tick, 1500);
  }
}

function stop() {
  if (idleHandle !== null) window.cancelIdleCallback(idleHandle);
  if (timer !== null) clearTimeout(timer);
  idleHandle = null;
  timer = null;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) start();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stop();
  };
}

export function useClock(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => now,
    () => null,
  );
}

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Accra",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** DVR-style timestamp, Ghana time, no seconds: "01-12-2026 21:45" */
export function formatDvrTime(ms: number): string {
  const p = Object.fromEntries(
    fmt.formatToParts(ms).map((x) => [x.type, x.value]),
  );
  return `${p.day}-${p.month}-${p.year} ${p.hour}:${p.minute}`;
}
