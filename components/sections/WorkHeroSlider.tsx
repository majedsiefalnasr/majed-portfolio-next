"use client";

import { useState, type MouseEvent } from "react";
import { CarouselButton } from "@/components/ui/CarouselButton";
import { LaptopMockup } from "@/components/shared/LaptopMockup";
import { BrowserMock } from "@/components/shared/BrowserMock";
import {
  Lightbox,
  type LightboxImage,
  type LightboxOrigin,
} from "@/components/ui/Lightbox";
import { useCarousel } from "@/lib/use-carousel";
import type { Work } from "@/types";

interface WorkHeroSliderProps {
  work: Work;
}

/**
 * The work detail hero from the Figma: a full-bleed center-mode slider of
 * wide presentation cards (the product on a laptop over a lime sweep, in
 * browser chrome on paper), neighbors peeking at the viewport edges,
 * circular prev/next below.
 */
export function WorkHeroSlider({ work }: WorkHeroSliderProps) {
  const { ref, canPrev, canNext, scrollPrev, scrollNext } = useCarousel();
  const { slug, title } = work;
  const cover = work.covers?.desktop ?? work.cover ?? "";
  const screenshot = cover;

  // Gallery screens double as lightbox images.
  const galleryImages: LightboxImage[] = (work.gallery ?? []).map((src, i) => ({
    src,
    alt: `${title} — screen ${i + 1}`,
  }));
  const [index, setIndex] = useState<number | null>(null);
  const [origin, setOrigin] = useState<LightboxOrigin | null>(null);

  function onOpen(e: MouseEvent<HTMLButtonElement>, i: number) {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width });
    setIndex(i);
  }

  // When `gallery` is set, show the real screens as plain images (top of each
  // screen, full slide width) — no device chrome, no background, no border.
  // Each tile opens the shared lightbox.
  const gallerySlides = galleryImages.map((img, i) => (
    <button
      key={img.src}
      type="button"
      onClick={(e) => onOpen(e, i)}
      aria-label={`Enlarge image: ${img.alt}`}
      className="focus-ring block h-[300px] w-full cursor-zoom-in overflow-hidden rounded-card sm:h-[480px]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img.src} alt={img.alt} className="w-full" draggable={false} />
    </button>
  ));

  const mockSlides = [
    <div
      key="laptop-hero"
      className="flex h-[300px] items-center justify-center overflow-hidden rounded-card sm:h-[480px]"
      style={{
        background:
          "linear-gradient(115deg, #cde747 0%, #62cc45 48%, #cbe746 100%)",
      }}
    >
      <LaptopMockup
        screenshot={screenshot}
        alt={`${title} — product on a laptop`}
        priority
        className="w-[66%]"
      />
    </div>,
    <div
      key="browser"
      className="flex h-[300px] items-center justify-center overflow-hidden rounded-card bg-surface ring-1 ring-ink/5 sm:h-[480px]"
    >
      <BrowserMock
        screenshot={screenshot}
        alt={`${title} — product screenshot`}
        url={`${slug}.com`}
        className="w-[70%] translate-y-[6%]"
      />
    </div>,
    <div
      key="laptop-cover"
      className="flex h-[300px] items-center justify-center overflow-hidden rounded-card sm:h-[480px]"
      style={{
        background:
          "linear-gradient(245deg, #cde747 0%, #62cc45 52%, #cbe746 100%)",
      }}
    >
      <LaptopMockup
        screenshot={cover}
        alt={`${title} — another product screen on a laptop`}
        className="w-[66%]"
      />
    </div>,
  ];

  const slides = gallerySlides.length > 0 ? gallerySlides : mockSlides;

  return (
    <div className="mx-[calc(50%-50vw)] flex w-screen flex-col gap-8">
      <ul
        ref={ref}
        aria-label={`${title} gallery`}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 px-[max(1.25rem,calc(50vw-30.625rem))] scroll-px-[max(1.25rem,calc(50vw-30.625rem))] select-none sm:gap-16 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:cursor-grab md:active:cursor-grabbing"
      >
        {slides.map((slide, i) => (
          <li key={i} className="w-[min(61.25rem,92vw)] shrink-0 snap-start">
            {slide}
          </li>
        ))}
      </ul>
      {/* Arrows at the end of the row (site-wide rule). */}
      <div className="mx-auto flex w-full max-w-page justify-end gap-3 px-5 sm:px-8">
        <CarouselButton direction="prev" onClick={scrollPrev} disabled={!canPrev} />
        <CarouselButton direction="next" onClick={scrollNext} disabled={!canNext} />
      </div>

      {galleryImages.length > 0 && (
        <Lightbox
          images={galleryImages}
          index={index}
          onClose={() => setIndex(null)}
          onNavigate={setIndex}
          origin={origin}
        />
      )}
    </div>
  );
}
