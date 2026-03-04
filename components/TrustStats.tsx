import React from "react";

export default function TrustStats(): React.ReactElement {
  return (
    <section
      className="bg-gray-50 px-4 py-8 text-slate-100 sm:py-12"
      data-animate="reveal"
      aria-labelledby="trust-heading"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mx-auto w-full rounded-3xl border border-slate-700/40 bg-slate-900 p-4 shadow-lg sm:p-6 md:w-[70%] md:p-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="min-w-0 flex-1">
              <h3 id="trust-heading" className="text-xl font-semibold text-slate-50 sm:text-2xl">
                Trusted, secure, and fast
              </h3>
              <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
                We never store your data for training. All processing is ephemeral and encrypted
                end-to-end.
              </p>

              <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
                <div className="mb-2 flex items-center gap-1 sm:mb-0" aria-hidden="true" data-parallax="0.25">
                  {/* ...SVG stars unchanged... */}
                  {/* (SVGs omitted for brevity) */}
                </div>

                <div className="text-center text-sm sm:text-left">
                  <div className="text-lg font-bold text-slate-50 sm:text-xl">4.8</div>
                  <div className="text-xs text-slate-400">Average rating (based on 1.2k+ reviews)</div>
                </div>

                <div className="mt-2 sm:ml-4 sm:mt-0">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-md border border-slate-600 bg-slate-800 px-3 py-1 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500/50"
                    aria-label="See reviews"
                  >
                    View reviews
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 w-full md:mt-0 md:w-1/2">
              <div
                className="grid grid-cols-1 gap-3 sm:grid-cols-3"
                data-animate="stagger"
                role="list"
                aria-label="Trust metrics"
              >
                <div className="card rounded-lg border border-slate-700/60 bg-slate-800/80 p-4 text-center" role="listitem">
                  <div className="text-xl font-bold text-slate-50 sm:text-2xl">1.2k+</div>
                  <div className="mt-1 text-xs text-slate-300">Active users</div>
                </div>
                <div className="card rounded-lg border border-slate-700/60 bg-slate-800/80 p-4 text-center" role="listitem">
                  <div className="text-xl font-bold text-slate-50 sm:text-2xl">24k+</div>
                  <div className="mt-1 text-xs text-slate-300">Jobs auto-applied</div>
                </div>
                <div className="card rounded-lg border border-slate-700/60 bg-slate-800/80 p-4 text-center" role="listitem">
                  <div className="text-xl font-bold text-slate-50 sm:text-2xl">99.9%</div>
                  <div className="mt-1 text-xs text-slate-300">Uptime</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center text-sm text-slate-400 sm:text-left">
              Built for privacy-first job seekers. Encrypted by design.
            </div>
            <div>
              <a
                href="#get-started"
                className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
              >
                Get started - it&apos;s free
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
