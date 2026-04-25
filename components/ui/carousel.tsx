"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";

export function Carousel({ images, title }: { images: string[]; title: string }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="relative overflow-hidden border border-white/15">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {images.map((src, index) => (
            <div className="min-w-0 flex-[0_0_100%]" key={`${src}-${index}`}>
              <div className="relative h-56 w-full md:h-72">
                <Image
                  src={src}
                  alt={`${title} - صورة ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        aria-label="الصورة السابقة"
        onClick={scrollPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/40 bg-black/40 p-2 text-white/90 transition-colors hover:text-[var(--brand-gold)]"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        aria-label="الصورة التالية"
        onClick={scrollNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/40 bg-black/40 p-2 text-white/90 transition-colors hover:text-[var(--brand-gold)]"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
