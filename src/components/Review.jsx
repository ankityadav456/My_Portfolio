"use client";

import { Star } from "lucide-react";

const reviews = [
  {
    name: "Adv. Dimple Chitte",
    role: "Family Lawyer",
    project: "Adv. Dimple Chitte Law Chambers",
    message:
      "Ankit built our family law website with a lot of patience and care. He made it simple for clients to understand our services and reach out for consultations, and handled every revision we asked for promptly.",
  },
  {
    name: "Pradeep Chitte",
    role: "Client",
    project: "Family Law Project",
    message:
      "Working with Ankit on the family lawyer project was very smooth. He explained everything clearly without technical jargon, delivered on time, and made sure the site worked cleanly on mobile phones as well.",
  },
  {
    name: "D'Souza",
    role: "Client",
    project: "Family Law Project",
    message:
      "Reliable, approachable, and easy to coordinate with throughout the family law website delivery. Ankit understood what the practice needed and put together a clean, trustworthy site for our clients.",
  },
];

const Review = () => {
  return (
    <section id="reviews" className="relative py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECTION HEADER */}
        <div className="relative text-center max-w-3xl mx-auto mb-10 sm:mb-12 select-none">
          <div
            aria-hidden="true"
            className="absolute -top-6 sm:-top-9 left-1/2 -translate-x-1/2 font-heading font-black tracking-widest uppercase text-6xl sm:text-7xl md:text-8xl select-none pointer-events-none section-watermark whitespace-nowrap z-0"
          >
            REVIEWS
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-white mb-2.5">
              Client &amp; Team <span className="text-primary">Reviews</span>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Feedback from clients I have worked with on real web projects.
            </p>
          </div>
        </div>

        {/* CLEAN 3-COLUMN REVIEWS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {reviews.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#0f172a]/80 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-colors duration-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                  "{item.message}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold font-heading flex items-center justify-center text-xs shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-bold font-heading text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.role} · {item.project}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Review;
