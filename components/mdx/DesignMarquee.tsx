"use client";

import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Image from "next/image";
import { Marquee } from "@/components/motion/Marquee";
import {
  Lightbox,
  type LightboxImage,
  type LightboxOrigin,
} from "@/components/ui/Lightbox";

interface DesignMarqueeProps {
  images: LightboxImage[];
}

/**
 * A full-bleed drifting strip of project screens for MDX case studies —
 * larger than the homepage marquee since its job is to show the work, not
 * decorate. Drag to scrub (via the underlying Marquee); click any tile to
 * open it in the shared lightbox.
 *
 * The Marquee captures the pointer for dragging, which swallows the tile's
 * own click on mouse. So mouse activation is resolved at the wrapper via
 * `elementFromPoint`, while a drag past a small threshold (tracked in the
 * capture phase) is ignored. Keyboard activation still flows through each
 * button's own onClick.
 */
export function DesignMarquee({ images }: DesignMarqueeProps) {
  const [index, setIndex] = useState<number | null>(null);
  const [origin, setOrigin] = useState<LightboxOrigin | null>(null);
  const movedRef = useRef(false);
  const startXRef = useRef(0);

  function openFrom(i: number, el: Element) {
    const r = el.getBoundingClientRect();
    setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width });
    setIndex(i);
  }

  function onDownCapture(e: ReactPointerEvent<HTMLDivElement>) {
    movedRef.current = false;
    startXRef.current = e.clientX;
  }
  function onMoveCapture(e: ReactPointerEvent<HTMLDivElement>) {
    if (Math.abs(e.clientX - startXRef.current) > 6) movedRef.current = true;
  }

  // Mouse/touch: the click lands on the captured Marquee container, so locate
  // the tile under the pointer and open it (unless the gesture was a drag).
  function onWrapperClick(e: ReactMouseEvent<HTMLDivElement>) {
    if (movedRef.current) return;
    if (!e.clientX && !e.clientY) return; // keyboard click — buttons handle it
    const tile = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest<HTMLElement>("[data-marquee-idx]");
    if (!tile) return;
    openFrom(Number(tile.dataset.marqueeIdx), tile);
  }

  return (
    <div
      className="my-10 mx-[calc(50%-50vw)] w-screen"
      onPointerDownCapture={onDownCapture}
      onPointerMoveCapture={onMoveCapture}
      onClick={onWrapperClick}
    >
      <Marquee speed={28} gapClass="gap-4 pe-4 md:gap-6 md:pe-6">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            data-marquee-idx={i}
            onClick={(e) => openFrom(i, e.currentTarget)}
            aria-label={`Enlarge image: ${img.alt}`}
            className="focus-ring relative aspect-[3/2] h-[340px] shrink-0 cursor-zoom-in overflow-hidden rounded-large bg-surface ring-1 ring-ink/5 sm:h-[440px]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 768px) 660px, 510px"
              className="object-cover object-top"
              draggable={false}
            />
          </button>
        ))}
      </Marquee>
      <Lightbox
        images={images}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={setIndex}
        origin={origin}
      />
    </div>
  );
}
