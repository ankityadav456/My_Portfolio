import { ArrowUpRight, Github } from "lucide-react";

const ProjectCard = ({
  imgSrc,
  title,
  description,
  tags,
  projectLink,
  githubLink,
  isLive,
}) => {
  return (
    <article className="group relative rounded-3xl bg-white/90 dark:bg-[#0f172a]/80 backdrop-blur-md border border-slate-200/90 dark:border-white/10 hover:border-orange-500/40 dark:hover:border-sky-400/40 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-sky-500/10 transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden">
      {/* CLEAN UNOBSTRUCTED PREVIEW */}
      <a
        href={projectLink}
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-36 sm:h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200/80 dark:border-white/10 block"
      >
        <img
          src={imgSrc}
          alt={title}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </a>

      {/* CONCISE CONTENT */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="text-sm sm:text-base font-bold font-heading text-slate-950 dark:text-white leading-snug">
            {title}
          </h3>
          {isLive && (
            <span className="shrink-0 mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-orange-500/10 text-orange-600 dark:bg-sky-400/10 dark:text-sky-400">
              Live
            </span>
          )}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 mb-3">
          {description}
        </p>

        {/* MAX 3 CLEAN TECH PILLS */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-slate-100/90 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* MINIMAL ACTION FOOTER */}
        <div className="pt-3 mt-auto border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-orange-600 dark:hover:text-sky-400 transition-colors group/link"
          >
            <span>{isLive ? "Visit Site" : "View Project"}</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>

          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub`}
              title="Source Code"
              className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-200/90 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/25 transition-colors"
            >
              <Github size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
