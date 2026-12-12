import { useEffect, useRef, type PointerEvent } from "react";

export default function useTraceSwipe(move: (direction: number) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const start = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;

    // A native fling consumes the next tap. Claim horizontal movement only,
    // leaving vertical scrolling and pinch zoom to the browser.
    function handleTouchMove(event: TouchEvent) {
      if (!event.cancelable || !start.current || event.touches.length !== 1)
        return;
      const { clientX, clientY } = event.touches[0];
      const dx = clientX - start.current.x;
      const dy = clientY - start.current.y;
      if (Math.abs(dx) > Math.abs(dy)) event.preventDefault();
    }
    stage.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => stage.removeEventListener("touchmove", handleTouchMove);
  }, []);

  return {
    ref,
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (!event.isPrimary || event.button !== 0 || start.current) return;
      if (event.target instanceof Element && event.target.closest("button"))
        return;
      event.currentTarget.setPointerCapture(event.pointerId);
      start.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
      };
    },
    onLostPointerCapture(event: PointerEvent<HTMLDivElement>) {
      if (start.current?.id === event.pointerId) start.current = null;
    },
    onPointerUp(event: PointerEvent<HTMLDivElement>) {
      if (start.current?.id !== event.pointerId) return;
      const dx = event.clientX - start.current.x;
      const dy = event.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx > 0 ? -1 : 1);
    },
  };
}
