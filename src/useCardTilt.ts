import { useEffect, useRef } from "react";

/** How far a card tilts at its edges, in degrees. */
const TILT_Y = 7;
const TILT_X = 6;
/** The hovered card's slab in 3D (9 px, as `.game:hover`), and how much it grows on the side that rises. */
const DEPTH = 9;
const LEAN = 4;
const PINK = "#ff46af";

/**
 * In 3D, the card under a mouse tilts toward the pointer, and its slab (see
 * `_relief.scss`) grows on the side that rises. No highlight over the text,
 * so it stays readable. Mouse only (a finger has no hover), never with
 * reduced motion, one card at a time; an effect, so it never runs during
 * render. Returns the ref to put on the grid of cards.
 */
export function useCardTilt<T extends HTMLElement>() {
  const grid = useRef<T>(null);

  useEffect(() => {
    const node = grid.current;
    if (!node) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let card: HTMLElement | null = null;

    const reset = () => {
      if (!card) return;
      card.classList.remove("is-tilting");
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
      card.style.removeProperty("box-shadow");
      card = null;
    };

    const move = (event: PointerEvent) => {
      const target = (event.target as Element).closest<HTMLElement>(".game");
      if (
        event.pointerType !== "mouse" ||
        event.buttons !== 0 ||
        still.matches ||
        document.documentElement.getAttribute("data-relief") !== "3d" ||
        !target
      ) {
        reset();
        return;
      }
      if (target !== card) reset();
      card = target;
      const box = target.getBoundingClientRect();
      const x = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
      const y = Math.min(Math.max((event.clientY - box.top) / box.height, 0), 1);
      const dx = DEPTH + (0.5 - x) * 2 * LEAN;
      const dy = DEPTH + (0.5 - y) * 2 * LEAN;
      const steps = Math.round(Math.max(dx, dy));
      const color = target.classList.contains("is-featured") ? PINK : "var(--color-shadow)";
      target.classList.add("is-tilting");
      target.style.setProperty("--ry", `${((x - 0.5) * 2 * TILT_Y).toFixed(2)}deg`);
      target.style.setProperty("--rx", `${((0.5 - y) * 2 * TILT_X).toFixed(2)}deg`);
      target.style.boxShadow = Array.from(
        { length: steps },
        (_, i) => `${((dx * (i + 1)) / steps).toFixed(1)}px ${((dy * (i + 1)) / steps).toFixed(1)}px 0 ${color}`,
      ).join(",");
    };

    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    node.addEventListener("pointerdown", reset);
    return () => {
      reset();
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
      node.removeEventListener("pointerdown", reset);
    };
  }, []);

  return grid;
}
