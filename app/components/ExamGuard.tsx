"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Proctoring for the full exam. It is honest about what it can do: it records
// that the candidate left the full screen, switched tab or window, or tried to
// copy the paper, and it blocks the obvious shortcuts inside the exam. It does
// not stop a second device, a phone next to the laptop, or a person sitting
// beside the candidate. Those need a human watching.

export type ProctorEventType =
  | "fullscreen-enter"
  | "fullscreen-exit"
  | "tab-hidden"
  | "tab-visible"
  | "window-blur"
  | "copy"
  | "paste"
  | "cut"
  | "contextmenu"
  | "text-select";

export interface ProctorEvent {
  at: number;
  type: ProctorEventType;
  note?: string;
}

export interface AnswerMark {
  at: number;
}

// Hossam's rule: three exits are warned and logged, the fourth closes the exam
// on the spot and hands it in. One constant, used by the warning, the report and
// the close. 0 turns the automatic close off.
export const EXIT_LIMIT = 3;

const KEY = "pruffit-proctor-v1";

function read(): ProctorEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as ProctorEvent[]) : [];
  } catch {
    return [];
  }
}

function write(events: ProctorEvent[]): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(events.slice(-400)));
  } catch {
    /* storage full or blocked: the in-memory list still holds this sitting */
  }
}

export function clearProctorLog(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

export function fullscreenSupported(): boolean {
  if (typeof document === "undefined") return false;
  return Boolean(document.documentElement.requestFullscreen);
}

export async function enterFullscreen(): Promise<boolean> {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    return true;
  } catch {
    return false;
  }
}

export interface ProctorState {
  events: ProctorEvent[];
  exits: number;
  blocked: number;
  fullscreenLost: boolean;
  supported: boolean;
  enter: () => void;
  reset: () => void;
}

// `active` is true while the paper is open. Outside that window nothing is
// recorded and nothing is blocked, so the report page and the rest of the site
// stay usable.
export function useProctor(
  active: boolean,
  options?: { onExitLimit?: (exits: number) => void },
): ProctorState {
  const [events, setEvents] = useState<ProctorEvent[]>([]);
  const [fullscreenLost, setFullscreenLost] = useState(false);
  const supported = fullscreenSupported();
  const activeRef = useRef(active);
  activeRef.current = active;
  const exitsRef = useRef(0);
  const limitRef = useRef(options?.onExitLimit);
  limitRef.current = options?.onExitLimit;

  useEffect(() => {
    setEvents(read());
  }, []);

  const log = useCallback((type: ProctorEventType, note?: string) => {
    setEvents((prev) => {
      const next = [...prev, { at: Date.now(), type, note }];
      write(next);
      return next;
    });
    if (type === "fullscreen-exit" || type === "tab-hidden" || type === "window-blur") {
      // A server-side trace as well, so the sitting is not only in this tab.
      void fetch("/api/proctor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, at: Date.now(), note }),
      }).catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!active) {
      setFullscreenLost(false);
      return;
    }

    const onFullscreen = () => {
      if (document.fullscreenElement) {
        setFullscreenLost(false);
        log("fullscreen-enter");
      } else {
        setFullscreenLost(true);
        exitsRef.current += 1;
        log("fullscreen-exit");
        if (EXIT_LIMIT > 0 && exitsRef.current > EXIT_LIMIT) {
          limitRef.current?.(exitsRef.current);
        }
      }
    };
    const onVisibility = () => log(document.hidden ? "tab-hidden" : "tab-visible");
    const onBlur = () => log("window-blur");
    const onCopy = (event: Event) => {
      event.preventDefault();
      log("copy", (event.target as HTMLElement | null)?.tagName);
    };
    const onCut = (event: Event) => {
      event.preventDefault();
      log("cut");
    };
    const onPaste = (event: Event) => {
      event.preventDefault();
      log("paste");
    };
    const onContext = (event: Event) => {
      event.preventDefault();
      log("contextmenu");
    };
    const onSelect = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest("[data-exam-paper]")) {
        event.preventDefault();
        log("text-select");
      }
    };

    document.addEventListener("fullscreenchange", onFullscreen);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    document.addEventListener("copy", onCopy, true);
    document.addEventListener("cut", onCut, true);
    document.addEventListener("paste", onPaste, true);
    document.addEventListener("contextmenu", onContext, true);
    document.addEventListener("selectstart", onSelect, true);

    return () => {
      document.removeEventListener("fullscreenchange", onFullscreen);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("copy", onCopy, true);
      document.removeEventListener("cut", onCut, true);
      document.removeEventListener("paste", onPaste, true);
      document.removeEventListener("contextmenu", onContext, true);
      document.removeEventListener("selectstart", onSelect, true);
    };
  }, [active, log]);

  const exits = events.filter((event) => event.type === "fullscreen-exit").length;
  const blocked = events.filter((event) =>
    ["copy", "paste", "cut", "contextmenu", "text-select"].includes(event.type),
  ).length;

  return {
    events,
    exits,
    blocked,
    fullscreenLost,
    supported,
    enter: () => {
      void enterFullscreen();
    },
    reset: () => {
      clearProctorLog();
      setEvents([]);
      setFullscreenLost(false);
      exitsRef.current = 0;
    },
  };
}

// What the report says about one sitting.
export interface ProctorSummary {
  exits: number;
  exitTimes: string[];
  tabSwitches: number;
  blocked: number;
  answered: number;
  averageSeconds: number | null;
  fastestSeconds: number | null;
  tooFast: boolean;
  needsReview: boolean;
  closedByLimit: boolean;
}

const TOO_FAST_SECONDS = 2.5;
const TOO_FAST_COUNT = 8;

export function summarise(events: ProctorEvent[], answerTimes: number[]): ProctorSummary {
  const clock = (at: number) => new Date(at).toLocaleTimeString("ar-EG-u-nu-latn", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const exitEvents = events.filter((event) => event.type === "fullscreen-exit");
  const tabSwitches = events.filter((event) => event.type === "tab-hidden").length;
  const blocked = events.filter((event) => ["copy", "paste", "cut", "contextmenu", "text-select"].includes(event.type)).length;

  const gaps: number[] = [];
  for (let i = 1; i < answerTimes.length; i += 1) {
    gaps.push((answerTimes[i] - answerTimes[i - 1]) / 1000);
  }
  const average = gaps.length ? gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length : null;
  const fastest = gaps.length ? Math.min(...gaps) : null;
  const quick = gaps.filter((gap) => gap < TOO_FAST_SECONDS).length;
  const tooFast = quick >= TOO_FAST_COUNT;

  return {
    exits: exitEvents.length,
    exitTimes: exitEvents.map((event) => clock(event.at)),
    tabSwitches,
    blocked,
    answered: answerTimes.length,
    averageSeconds: average === null ? null : Math.round(average * 10) / 10,
    fastestSeconds: fastest === null ? null : Math.round(fastest * 10) / 10,
    tooFast,
    needsReview: exitEvents.length > 0 || tabSwitches > 0 || blocked > 0 || tooFast,
    closedByLimit: EXIT_LIMIT > 0 && exitEvents.length > EXIT_LIMIT,
  };
}
