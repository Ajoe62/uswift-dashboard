import React from "react";
import NewsletterForm from "@/components/NewsletterForm";
import SocialLinks from "@/components/SocialLinks";

/**
 * ModernShowcase - section placed after Testimonials.
 * SiteFooter - accessible footer with newsletter + social links.
 */

export function ModernShowcase(): React.ReactElement {
  return (
    <section
      className="bg-gray-50 px-4 py-10 text-slate-100 sm:py-16"
      data-animate="reveal"
      aria-labelledby="modern-showcase-heading"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mx-auto w-full rounded-3xl border border-slate-700/40 bg-slate-900 p-4 shadow-xl sm:p-6 md:w-[70%] md:p-10">
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-2">
            <div>
              <h2
                id="modern-showcase-heading"
                className="text-2xl font-extrabold leading-tight text-slate-50 sm:text-3xl md:text-4xl"
              >
                Get hired faster with privacy-first automation
              </h2>
              <p className="mt-3 max-w-lg text-sm text-slate-300 sm:text-base">
                Auto-apply, AI-crafted resumes, and job insights - all encrypted and ephemeral.
                Focus on interviews, not forms.
              </p>

              <div className="mt-6 flex flex-col flex-wrap gap-3 sm:flex-row" data-animate="reveal">
                <a
                  href="#get-started"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
                >
                  Get started - it&apos;s free
                </a>
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-600 px-4 py-3 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500/50"
                >
                  Live demo
                </a>
              </div>

              <ul className="mt-8 space-y-3" data-animate="stagger" role="list" aria-label="Key features">
                <li className="card flex items-start gap-3">
                  <span className="mt-1 flex-none">
                    <svg className="h-6 w-6 text-blue-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-semibold text-slate-50">Auto-apply with one click</div>
                    <div className="text-xs text-slate-300 sm:text-sm">
                      Save hours - apply to matched jobs automatically while you focus on interviews.
                    </div>
                  </div>
                </li>

                <li className="card flex items-start gap-3">
                  <span className="mt-1 flex-none">
                    <svg className="h-6 w-6 text-blue-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M12 20v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 4v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-semibold text-slate-50">Privacy-first AI</div>
                    <div className="text-xs text-slate-300 sm:text-sm">
                      Your data is processed ephemerally - never stored for training.
                    </div>
                  </div>
                </li>

                <li className="card flex items-start gap-3">
                  <span className="mt-1 flex-none">
                    <svg className="h-6 w-6 text-blue-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M20 21v-2a4 4 0 00-3-3.87" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M4 21v-2a4 4 0 013-3.87" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 7a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-semibold text-slate-50">Real-time job insights</div>
                    <div className="text-xs text-slate-300 sm:text-sm">
                      See which listings are most likely to convert and which recruiters are active now.
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-6 text-xs text-slate-400 sm:text-sm">
                Trusted by job seekers worldwide - 1.2k+ reviews, 24k+ auto-applies.
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center md:mt-0">
              <div className="w-full max-w-md overflow-hidden rounded-xl ring-1 ring-slate-700/50">
                <div
                  className="bg-gradient-to-tr from-slate-800 to-slate-700 p-4 sm:p-6"
                  data-parallax="0.12"
                  data-animate="reveal"
                >
                  <div className="card flex h-48 flex-col justify-between rounded-lg border border-slate-700/60 bg-slate-800 p-2 sm:p-4">
                    <div className="text-xs text-slate-300">Resume Preview</div>
                    <div className="mt-2">
                      <div className="mb-2 h-3 w-3/4 rounded bg-slate-600" />
                      <div className="mb-2 h-3 w-1/2 rounded bg-slate-700" />
                      <div className="h-3 w-5/6 rounded bg-slate-600" />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                      <div>
                        AI score: <span className="font-semibold text-slate-50">92</span>
                      </div>
                      <div>Updated just now</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter(): React.ReactElement {
  return (
    <footer
      className="bg-gray-50 text-gray-600 border-t border-gray-200"
      data-animate="reveal"
      aria-labelledby="footer-heading"
      role="contentinfo"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="container mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8" data-animate="stagger" role="list">
          <div className="card" role="listitem">
            <h4 className="text-base sm:text-lg font-semibold text-gray-900">Uswift</h4>
            <p className="mt-2 text-xs sm:text-sm text-gray-600 max-w-sm">
              Job search automation built for privacy-first professionals. We keep your data secure and your applications efficient.
            </p>
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:col-span-1" role="listitem">
            <div className="card">
              <h5 className="text-xs sm:text-sm font-medium text-gray-900">Product</h5>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-gray-600">
                <li><a href="/features" className="hover:text-uswift-primary transition-colors">Features</a></li>
                <li><a href="/pricing" className="hover:text-uswift-primary transition-colors">Pricing</a></li>
                <li><a href="/how-it-works" className="hover:text-uswift-primary transition-colors">How it works</a></li>
                <li><a href="/trust" className="hover:text-uswift-primary transition-colors">Trust</a></li>
              </ul>
            </div>

            <div className="card">
              <h5 className="text-xs sm:text-sm font-medium text-gray-900">Company</h5>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-gray-600">
                <li><a href="/about" className="hover:text-uswift-primary transition-colors">About</a></li>
                <li><a href="/careers" className="hover:text-uswift-primary transition-colors">Careers</a></li>
                <li><a href="/blog" className="hover:text-uswift-primary transition-colors">Blog</a></li>
                <li><a href="/contact" className="hover:text-uswift-primary transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="card" role="listitem">
            <h5 className="text-xs sm:text-sm font-medium text-gray-900">Connect</h5>
            <div className="mt-3" aria-label="Social links">
              <SocialLinks
                containerClassName="flex items-center gap-2 sm:gap-3"
                linkClassName="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors duration-200 hover:bg-blue-600 hover:text-white"
                iconClassName="h-5 w-5"
              />
            </div>

            <div className="mt-6 text-xs text-gray-500">
              <a href="/privacy" className="hover:text-uswift-primary transition-colors mr-3">Privacy</a>
              <a href="/terms" className="hover:text-uswift-primary transition-colors mr-3">Terms</a>
              <a href="/security" className="hover:text-uswift-primary transition-colors">Security</a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 text-xs sm:text-sm text-gray-500 flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-4">
          <div>&copy; {new Date().getFullYear()} Uswift - All rights reserved.</div>
          <div>Made with care · <a href="/contact" className="hover:underline">Contact us</a></div>
        </div>
      </div>
    </footer>
  );
}

export default ModernShowcase;
