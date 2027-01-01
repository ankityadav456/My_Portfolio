"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

import yumigo from "../assets/images/Yumigo.png";
import familyLawyerImg from "../assets/images/family-lawyer-india.png";
import spotify from "../assets/images/Spotify-App.png";
import portfolio from "../assets/images/portfolio.png";
import todo from "../assets/images/to-do.png";
import foodSharp from "../assets/images/food-sharp.webp";
import music from "../assets/images/music.jpg";

const filterCategories = [
  { id: "all", label: "All" },
  { id: "mern", label: "MERN Stack" },
  { id: "web", label: "Web Apps" },
  { id: "mobile", label: "Mobile" },
];

const works = [
  {
    id: "familylawyerindia",
    imgSrc: familyLawyerImg,
    title: "FamilyLawyerIndia",
    description:
      "Client platform for a Mumbai family law practice with service search and consultation booking.",
    category: "mern",
    tags: ["React", "Node.js", "MongoDB"],
    projectLink: "https://lawyerfamily.in/",
    githubLink: "https://github.com/ankityadav456/familyLawerIndia",
    isLive: true,
  },
  {
    id: "yumigo",
    imgSrc: yumigo,
    title: "Yumigo Food Ordering",
    description:
      "Full-stack food ordering app with cart management, JWT auth, and Stripe checkout.",
    category: "mern",
    tags: ["React", "Express", "MongoDB"],
    projectLink: "https://yumigo-frontend.onrender.com/",
    githubLink: "https://github.com/ankityadav456/Yumigo-Food-Ordering-Web-App",
    isLive: true,
  },
  {
    id: "portfolio",
    imgSrc: portfolio,
    title: "Developer Portfolio",
    description:
      "Personal portfolio built with React, Tailwind CSS, GSAP animations, and smooth scrolling.",
    category: "web",
    tags: ["React", "Tailwind CSS", "GSAP"],
    projectLink: "https://ankityadav456.github.io/My_Portfolio/",
    githubLink: "https://github.com/ankityadav456/My_Portfolio",
    isLive: true,
  },
  {
    id: "todo",
    imgSrc: todo,
    title: "Employee Management",
    description:
      "Full CRUD dashboard for managing staff records, departments, and roles via REST APIs.",
    category: "mern",
    tags: ["React", "Node.js", "MongoDB"],
    projectLink: "https://github.com/ankityadav456/user-managment_.git",
    githubLink: "https://github.com/ankityadav456/user-managment_.git",
    isLive: false,
  },
  {
    id: "spotify",
    imgSrc: spotify,
    title: "Spotify Web Player",
    description:
      "Responsive React music player with interactive playlists, album art, and audio controls.",
    category: "web",
    tags: ["React", "JavaScript", "CSS3"],
    projectLink: "https://github.com/ankityadav456/Spotify-Clone-App",
    githubLink: "https://github.com/ankityadav456/Spotify-Clone-App",
    isLive: false,
  },
  {
    id: "foodsharp",
    imgSrc: foodSharp,
    title: "Food-Sharp Android",
    description:
      "Native Kotlin food-ordering app with category filters, item details, and cart state.",
    category: "mobile",
    tags: ["Kotlin", "Android", "REST APIs"],
    projectLink: "https://github.com/ankityadav456/Food-sharp",
    githubLink: "https://github.com/ankityadav456/Food-sharp",
    isLive: false,
  },
  {
    id: "music",
    imgSrc: music,
    title: "Android Music Player",
    description:
      "Native Kotlin audio player with background playback, notification controls, and seekbar.",
    category: "mobile",
    tags: ["Kotlin", "Android", "MediaPlayer"],
    projectLink: "https://github.com/ankityadav456/-Music-Player",
    githubLink: "https://github.com/ankityadav456/-Music-Player",
    isLive: false,
  },
];

const Work = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? works
      : works.filter((w) => w.category === activeFilter);

  return (
    <section id="work" className="relative py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECTION HEADER */}
        <div className="relative text-center max-w-3xl mx-auto mb-9 sm:mb-11 select-none">
          <div
            aria-hidden="true"
            className="absolute -top-6 sm:-top-9 left-1/2 -translate-x-1/2 font-heading font-black tracking-widest uppercase text-6xl sm:text-7xl md:text-8xl select-none pointer-events-none section-watermark whitespace-nowrap z-0"
          >
            PROJECTS
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-white mb-2.5">
              Featured <span className="text-primary">Projects</span>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Selected client, full-stack, and mobile applications I have built and shipped.
            </p>
          </div>
        </div>

        {/* MINIMAL SEGMENTED FILTER */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <div className="inline-flex items-center p-1 rounded-full bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 backdrop-blur-md">
            {filterCategories.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative px-3.5 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-white dark:text-slate-950"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeWorkTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-slate-900 dark:bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
