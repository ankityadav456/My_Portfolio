"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import reactIcon from "../assets/images/react.svg";
import nodejsIcon from "../assets/images/nodejs.svg";
import expressIcon from "../assets/images/express.svg";
import mongodbIcon from "../assets/images/mongodb.png";
import javascriptIcon from "../assets/images/javascript.svg";
import htmlIcon from "../assets/images/html.svg";
import gitIcon from "../assets/images/git.svg";
import figmaIcon from "../assets/images/figma.svg";
import tailwindIcon from "../assets/images/tailwind.svg";
import vscodeIcon from "../assets/images/vscode.svg";
import firebaseIcon from "../assets/images/firebase.svg";
import kotlinIcon from "../assets/images/Kotlin.svg";

const tabs = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools" },
];

const skills = [
  {
    name: "React.js",
    role: "Components, Hooks & SPAs",
    icon: reactIcon,
    category: "frontend",
  },
  {
    name: "JavaScript (ES6+)",
    role: "Async Flows & DOM APIs",
    icon: javascriptIcon,
    category: "frontend",
  },
  {
    name: "Tailwind CSS",
    role: "Responsive Design Systems",
    icon: tailwindIcon,
    category: "frontend",
  },
  {
    name: "HTML5 & CSS3",
    role: "Semantic & Accessible UI",
    icon: htmlIcon,
    category: "frontend",
  },
  {
    name: "Node.js",
    role: "Server Runtime & APIs",
    icon: nodejsIcon,
    category: "backend",
  },
  {
    name: "Express.js",
    role: "REST Routing & Middleware",
    icon: expressIcon,
    category: "backend",
  },
  {
    name: "MongoDB",
    role: "Schemas & Atlas Queries",
    icon: mongodbIcon,
    category: "backend",
  },
  {
    name: "Firebase",
    role: "Auth & Realtime Services",
    icon: firebaseIcon,
    category: "backend",
  },
  {
    name: "Git & GitHub",
    role: "Branching & Code Reviews",
    icon: gitIcon,
    category: "tools",
  },
  {
    name: "Figma",
    role: "Wireframes to Pixel UI",
    icon: figmaIcon,
    category: "tools",
  },
  {
    name: "VS Code",
    role: "Debugging & Dev Tooling",
    icon: vscodeIcon,
    category: "tools",
  },
  {
    name: "Kotlin",
    role: "Native Android Apps",
    icon: kotlinIcon,
    category: "tools",
  },
];

const secondaryTools = [
  "GSAP",
  "React Router",
  "Redux",
  "Bootstrap & Metronic",
  "JWT & Stripe API",
  "Nodemailer",
  "Chrome DevTools & Lighthouse",
  "Postman",
  "ASP.NET MVC",
];

const Skill = () => {
  const [activeTab, setActiveTab] = useState("all");

  const visibleSkills =
    activeTab === "all"
      ? skills
      : skills.filter((item) => item.category === activeTab);

  return (
    <section id="skills" className="relative py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECTION HEADER */}
        <div className="relative text-center max-w-3xl mx-auto mb-9 sm:mb-11 select-none">
          <div
            aria-hidden="true"
            className="absolute -top-6 sm:-top-9 left-1/2 -translate-x-1/2 font-heading font-black tracking-widest uppercase text-6xl sm:text-7xl md:text-8xl select-none pointer-events-none section-watermark whitespace-nowrap z-0"
          >
            SKILLS
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-white mb-2.5">
              Skills &amp; <span className="text-primary">Toolkit</span>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Core technologies I work with to design, build, and ship production web applications.
            </p>
          </div>
        </div>

        {/* MINIMAL SEGMENTED TAB CONTROL */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <div className="inline-flex items-center p-1 rounded-full bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 backdrop-blur-md">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-white dark:text-slate-950"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-slate-900 dark:bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CLEAN MODERN 4x3 ICON GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              className="group relative overflow-hidden rounded-2xl p-4 sm:p-5 bg-white/90 dark:bg-[#0f172a]/75 backdrop-blur-md border border-slate-200/90 dark:border-white/10 hover:border-orange-500/40 dark:hover:border-sky-400/40 shadow-xs hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-sky-500/10 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-3.5"
            >
              {/* Subtle hover accent tint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-500/[0.04] via-transparent to-transparent dark:from-sky-400/[0.07] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Icon container */}
              <div className="relative z-10 w-11 h-11 rounded-xl bg-slate-50 dark:bg-white/95 border border-slate-200/70 dark:border-transparent flex items-center justify-center p-2.5 shrink-0 group-hover:scale-105 transition-transform duration-300">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>

              {/* Concise title + role */}
              <div className="relative z-10 min-w-0">
                <h3 className="text-sm sm:text-[15px] font-bold font-heading text-slate-900 dark:text-white truncate">
                  {skill.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {skill.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* SUBTLE SINGLE-LINE ECOSYSTEM FOOTER */}
        <p className="mt-8 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Also experienced with:
          </span>{" "}
          {secondaryTools.join(" · ")}
        </p>
      </div>
    </section>
  );
};

export default Skill;
