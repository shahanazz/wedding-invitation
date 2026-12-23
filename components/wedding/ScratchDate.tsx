"use client";

import { useEffect, useRef, useState } from "react";

export function ScratchDate({
  date,
  onRevealed,
}: {
  date: string;
  onRevealed?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratching = useRef(false);
  const completionReported = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.fillStyle = "#9276B5";
    context.fillRect(0, 0, rect.width, rect.height);

    context.fillStyle = "rgba(255,255,255,.22)";
    for (let index = 0; index < 26; index += 1) {
      context.beginPath();
      context.arc(
        (index * 53 + 20) % rect.width,
        (index * 37 + 12) % rect.height,
        1 + (index % 3),
        0,
        Math.PI * 2,
      );
      context.fill();
    }
  }, []);

  function scratch(clientX: number, clientY: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    context.arc(clientX - rect.left, clientY - rect.top, 28, 0, Math.PI * 2);
    context.fill();

    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    let sampled = 0;
    for (let index = 3; index < pixels.length; index += 64) {
      sampled += 1;
      if (pixels[index] < 80) transparent += 1;
    }
    if (!completionReported.current && sampled > 0 && transparent / sampled > 0.38) {
      completionReported.current = true;
      setRevealed(true);
      onRevealed?.();
    }
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-white/70 shadow-[0_18px_60px_rgba(57,38,77,.38)]">
      <div className="absolute inset-0 grid place-items-center bg-lavender-mist px-5 text-center text-deep-purple">
        <div>
          <p className="text-[8px] uppercase tracking-[0.34em] text-royal-purple">Our wedding date</p>
          <p className="mt-3 font-serif text-4xl leading-none sm:text-5xl">{date}</p>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        aria-label="Scratch to reveal the wedding date"
        className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-700 ${
          revealed ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
        onPointerDown={(event) => {
          scratching.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          scratch(event.clientX, event.clientY);
        }}
        onPointerMove={(event) => {
          if (scratching.current) scratch(event.clientX, event.clientY);
        }}
        onPointerUp={() => {
          scratching.current = false;
        }}
        onPointerCancel={() => {
          scratching.current = false;
        }}
      />
    </div>
  );
}
