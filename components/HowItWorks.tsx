"use client";

import { useState } from "react";

export default function HowItWorks() {
  const YOUTUBE_ID = "44a4a6EOIiE";
  const [isPlayerLoaded, setIsPlayerLoaded] = useState(false);

  return (
    <section className="bg-white px-4 py-10 text-black sm:py-16" data-animate="reveal" aria-labelledby="howitworks-heading">
      <div className="mx-auto max-w-2xl sm:max-w-4xl">
        <h2 id="howitworks-heading" className="mb-4 text-2xl font-bold text-uswift-navy sm:text-3xl" data-animate="reveal">
          How it works
        </h2>
        <p className="mb-4 text-sm text-gray-700 sm:mb-6 sm:text-base" data-animate="reveal">
          Watch a short demo showing how the Uswift browser extension can save time by auto-applying and managing your applications.
        </p>

        <div
          className="relative aspect-video overflow-hidden rounded-xl border border-gray-200 bg-gray-900 shadow-lg"
          data-animate="reveal"
          role="region"
          aria-label="Demo video"
        >
          {isPlayerLoaded ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title="Uswift demo"
              loading="eager"
              frameBorder="0"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlayerLoaded(true)}
              className="group relative h-full w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-400/60"
              aria-label="Play demo video"
            >
              <img
                src={`https://i.ytimg.com/vi/${YOUTUBE_ID}/hqdefault.jpg`}
                alt="Uswift demo video thumbnail"
                className="h-full w-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>
              <div className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-xs text-white">
                Click to play demo
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
