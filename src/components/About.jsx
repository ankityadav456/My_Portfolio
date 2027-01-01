"use client";

import { useLenis } from "lenis/react";
import { FileDown, ArrowRight } from "lucide-react";
import developerAvatar from "../assets/images/developer_3d_avatar.png";
import heroIcon from "../assets/images/heroIcon.png";

const baseUrl = (import.meta.env.BASE_URL || "/").endsWith("/")
  ? import.meta.env.BASE_URL || "/"
  : `${import.meta.env.BASE_URL}/`;
const resumeUrl = `${baseUrl}Ankit_Yadav_ResumeNew.pdf`;

const overviewItems = [
  {
    label: "Experience",
    value: "3+ Years",
    detail: "Production React & MERN web applications",
  },
  {
    label: "Education",
    value: "B.Sc. in Computer Science",
    detail: "S.I.W.S College, Mumbai (2020 – 2023) · 8.14 CGPI, Distinction",
  },
  {
    label: "Core Stack",
    value: "React, Next.js, JavaScript",
    detail: "Node.js, Express, MongoDB, Tailwind CSS",
  },
  {
    label: "Location & Status",
    value: "Mumbai, India",
    detail: "Open to full-time frontend & full-stack roles",
  },
];

const About = () => {
  const lenis = useLenis();

  const handleScrollToContact = (e) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo("#contact", { offset: -80 });
    } else {
      const el = document.querySelector("#contact");
      if (el) {
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY - 80,
        });
      }
    }
  };

  return (
    <section id="about" className="relative py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECTION HEADER */}
        <div className="relative text-center max-w-3xl mx-auto mb-10 sm:mb-14 select-none">
          <div
            aria-hidden="true"
            className="absolute -top-6 sm:-top-9 left-1/2 -translate-x-1/2 font-heading font-black tracking-widest uppercase text-6xl sm:text-7xl md:text-8xl select-none pointer-events-none section-watermark whitespace-nowrap z-0"
          >
            ABOUT
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-white mb-2.5">
              About <span className="text-primary">Me</span>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              A quick look at my background, how I work with teams, and what I bring to a role.
            </p>
          </div>
        </div>

        {/* CLEAN UNIFIED PROFILE CARD */}
        <div className="bg-white dark:bg-[#0f172a]/80 rounded-3xl border border-slate-200 dark:border-white/10 p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT: HUMAN STORY & HR ACTIONS */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3.5 pb-5 border-b border-slate-100 dark:border-white/10">
                <div className="group relative w-14 h-14 rounded-full p-0.5 bg-gradient-to-b from-orange-500/25 to-amber-500/10 dark:from-sky-400/25 dark:to-blue-500/10 border border-orange-500/30 dark:border-sky-400/30 shrink-0">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-white dark:bg-slate-900">
                    <img
                      src={developerAvatar}
                      alt="Ankit Yadav"
                      className="pt-1 w-full h-full object-contain object-top transition-all duration-300 group-hover:opacity-0 group-hover:scale-95"
                    />
                    <img
                      src={heroIcon}
                      alt="Ankit Yadav"
                      className="absolute inset-0 w-full h-full object-cover object-top opacity-0 scale-105 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 pointer-events-none"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-heading text-slate-950 dark:text-white">
                    Ankit Yadav
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Frontend &amp; MERN Developer
                  </p>
                </div>
              </div>

              <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>
                  I'm a frontend and MERN stack developer from Mumbai with over 3 years of experience building web applications people genuinely enjoy using. Most of my day-to-day work is in{" "}
                  <span className="font-medium text-slate-900 dark:text-white">React and JavaScript</span>
                  —turning Figma designs into responsive interfaces, integrating APIs cleanly, and keeping pages fast across devices.
                </p>
                <p>
                  When a feature calls for end-to-end ownership, I also work across{" "}
                  <span className="font-medium text-slate-900 dark:text-white">Node.js, Express, and MongoDB</span>
                  . I care about clear communication with designers and teammates, writing code that's easy for others to maintain, and shipping dependable work without unnecessary complexity.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <FileDown size={15} />
                  <span>View Resume</span>
                </a>

                <a
                  href="#contact"
                  onClick={handleScrollToContact}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/30 hover:bg-slate-50 dark:hover:bg-white/5 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Get in Touch</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* RIGHT: SCANNABLE AT-A-GLANCE SUMMARY FOR HRs */}
            <div className="lg:col-span-5 lg:border-l lg:border-slate-200/80 lg:dark:border-white/10 lg:pl-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                At a Glance
              </p>

              <dl className="divide-y divide-slate-100 dark:divide-white/5">
                {overviewItems.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-semibold text-slate-950 dark:text-white mt-0.5">
                      {item.value}
                    </dd>
                    <dd className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
