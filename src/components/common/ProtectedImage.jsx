"use client";

import Image from "next/image";

// A picture that is hard to save by accident: no drag, no right-click menu, no text selection, and a clear layer on top so a click lands
// on the layer, not on the file. This only stops casual saving. Anything shown in a browser can still be captured, so it is not a lock.
export default function ProtectedImage({ src, alt, width, height, className = "", priority = false, sizes, quality, unoptimized }) {
  const block = event => event.preventDefault();
  return (
    <div className={`relative select-none [-webkit-touch-callout:none] ${className}`} onContextMenu={block} onDragStart={block}>
      <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes} quality={quality} unoptimized={unoptimized} draggable={false} className="pointer-events-none h-auto w-full select-none" />
      <div aria-hidden className="absolute inset-0" />
    </div>
  );
}
