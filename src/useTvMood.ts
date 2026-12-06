import { useCallback, useEffect, useRef, useState, type Dispatch, type MouseEvent, type SetStateAction } from "react";
import type { Mood } from "./tv";
import { useTimers } from "./useTimers";

/** A passing mood, shown for a moment over the resting one. */
export type Flash = Extract<Mood, "happy" | "wow" | "read"> | null;

/** Where the TV's eyes look, each axis from -1 to 1 in quarter steps. */
export type Gaze = { x: number; y: number };

export type TvMood = {
  flash: Flash;
  gaze: Gaze;
  setLookDown: Dispatch<SetStateAction<boolean>>;
  /** The visitor typed in the search box. */
  onType: () => void;
  /** The player count changed. */
  onPlayersChange: () => void;
  /** Pointer over the banner; `screen` is the TV screen's box, null if not drawn. */
  follow: (event: MouseEvent<HTMLElement>, screen: DOMRect | null) => void;
  /** Pointer left the banner: eyes back to the centre. */
  rest: () => void;
};

/**
 * What the banner's TV shows, by priority: the reels while a draw spins, tears
 * when nothing matches, then a passing mood, the open drawer's smile, or rest.
 */
export function screenMood(state: { isSpinning: boolean; count: number; flash: Flash; isDrawerOpen: boolean }): Mood {
  if (state.isSpinning) return "reels";
  if (state.count === 0) return "sad";
  if (state.flash === "read" || state.flash === "wow") return state.flash;
  if (state.flash === "happy" || state.isDrawerOpen) return "happy";
  return "idle";
}

/**
 * The pawns act out the TV's passing moods but not the open drawer's smile:
 * they already hop when its floppy lands.
 */
export function pawnMoodFor(mood: Mood, flash: Flash): Mood {
  return mood === "happy" && flash !== "happy" ? "idle" : mood;
}

const quarter = (value: number) => Math.round(Math.max(-1, Math.min(1, value)) * 4) / 4;

/**
 * The TV's passing moods, over its resting one: it reads while you type,
 * smiles when results come back, goes round-eyed when one game is left. Its
 * eyes follow the pointer, and look down at the search box while it has focus.
 */
export function useTvMood(resultCount: number): TvMood {
  const { later } = useTimers();
  const [flash, setFlash] = useState<Flash>(null);
  const [gaze, setGaze] = useState<Gaze>({ x: 0, y: 0 });
  const [lookDown, setLookDown] = useState(false);
  const count = useRef(resultCount);
  const previousCount = useRef(resultCount);
  count.current = resultCount;

  const show = useCallback(
    (mood: Flash, ms: number, then?: () => void) => {
      setFlash(mood);
      later("mood", ms, () => (then ? then() : setFlash(null)));
    },
    [later],
  );

  /** One game left after a pause: wow, otherwise back to rest. */
  const settle = useCallback(() => {
    if (count.current === 1) show("wow", 900);
    else setFlash(null);
  }, [show]);

  const onType = useCallback(() => show("read", 900, settle), [show, settle]);
  const onPlayersChange = useCallback(() => show("happy", 760, settle), [show, settle]);

  // Any other change to the list (a genre, an option): react to what it did.
  useEffect(() => {
    const before = previousCount.current;
    previousCount.current = resultCount;
    if (flash === "read" || before === resultCount) return;
    if (resultCount === 1) show("wow", 900);
    else if (before === 0 && resultCount > 0) show("happy", 700);
  }, [resultCount, flash, show]);

  /** Pointer over the banner, relative to the screen's centre. */
  const follow = useCallback((event: MouseEvent<HTMLElement>, screen: DOMRect | null) => {
    if (!screen) return;
    const x = quarter((event.clientX - (screen.left + screen.width / 2)) / 420);
    const y = quarter((event.clientY - (screen.top + screen.height / 2)) / 320);
    setGaze((current) => (current.x === x && current.y === y ? current : { x, y }));
  }, []);

  const rest = useCallback(() => setGaze({ x: 0, y: 0 }), []);

  return {
    flash,
    gaze: lookDown ? { x: -0.75, y: 1 } : gaze,
    setLookDown,
    onType,
    onPlayersChange,
    follow,
    rest,
  };
}
