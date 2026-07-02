"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/chicky-1.webp",
    alt: "Chicken Road screen 1",
  },
  {
    src: "/images/chicky-2.webp",
    alt: "Chicken Road screen 2",
  },
  {
    src: "/images/chicky-3.webp",
    alt: "Chicken Road screen 3",
  },
  {
    src: "/images/chicky-4.webp",
    alt: "Chicken Road screen 4",
  },
];

export default function GamePhoneSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-gradient-to-b from-[#210000] to-[#120000] px-4 py-8">
      <div className="mx-auto w-full max-w-[560px]">
        <div className="relative mx-auto aspect-[19/9] w-full rounded-[2.2rem] border-[4px] border-zinc-500 bg-black p-[8px] shadow-[0_0_40px_rgba(0,0,0,0.8)]">
          {/* phone side buttons */}
          <div className="absolute left-24 -top-[5px] h-[4px] w-14 rounded-full bg-zinc-600" />
          <div className="absolute left-44 -top-[5px] h-[4px] w-10 rounded-full bg-zinc-600" />
          <div className="absolute right-24 -bottom-[5px] h-[4px] w-16 rounded-full bg-zinc-600" />

          {/* camera / speaker area */}
          <div className="absolute left-4 top-1/2 z-20 h-[80px] w-[22px] -translate-y-1/2 rounded-full bg-black shadow-inner">
            <div className="absolute left-1/2 top-1/2 h-[34px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-800" />
          </div>

          {/* screen */}
          <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-zinc-950">
            {slides.map((slide, index) => (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  activeIndex === index ? "opacity-100" : "opacity-0"
                }`}
              >
               <Image
  src={slide.src}
  alt={slide.alt}
  fill
  sizes="(max-width: 640px) 100vw, 560px"
  className="object-cover"
  priority={index === 0}
/>
              </div>
            ))}

            {/* dark bottom overlay */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            {/* title */}
            <div className="absolute bottom-4 left-1/2 z-10 w-full -translate-x-1/2 px-4 text-center">
              <h3 className="text-xl font-black uppercase tracking-wide text-white drop-shadow-lg">
                Chicken Road 2
              </h3>
              <p className="mt-1 text-xs text-white/80">
                Live gameplay preview
              </p>
            </div>

            {/* indicators */}
            <div className="absolute right-5 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    activeIndex === index
                      ? "bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.9)]"
                      : "bg-white/40"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}