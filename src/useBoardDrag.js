import { useRef } from "react";

const THRESHOLD = 30;

export function useBoardDrag(onSwipe) {
  const dragStart = useRef(null);

  function handlePointerDown(x, y) {
    dragStart.current = { x, y };
  }

  function handlePointerUp(x, y) {
    if (!dragStart.current) return;
    const dx = x - dragStart.current.x;
    const dy = y - dragStart.current.y;
    dragStart.current = null;

    if (Math.abs(dx) < THRESHOLD && Math.abs(dy) < THRESHOLD) return;

    if (Math.abs(dx) > Math.abs(dy)) {
      onSwipe(dx > 0 ? "right" : "left");
    } else {
      onSwipe(dy > 0 ? "down" : "up");
    }
  }

  return { handlePointerDown, handlePointerUp };
}
