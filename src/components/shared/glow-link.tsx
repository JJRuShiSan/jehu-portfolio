"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type PointerEvent } from "react";

type GlowLinkProps = ComponentPropsWithoutRef<"a">;

/**
 * An <a> with the brand glow that follows the pointer. It writes --x/--y straight to the element
 * (no React state), at most once per frame. The `glow` utility in globals.css draws it.
 */
export function GlowLink({ className = "", onPointerEnter, onPointerMove, ...props }: GlowLinkProps) {
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function track(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType === "touch") return;
    const el = event.currentTarget;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--x", `${clientX - rect.left}px`);
      el.style.setProperty("--y", `${clientY - rect.top}px`);
    });
  }

  return (
    <a
      {...props}
      className={`glow ${className}`}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        track(e);
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        track(e);
      }}
    />
  );
}
