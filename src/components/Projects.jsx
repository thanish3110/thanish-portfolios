import { Github } from "./SocialIcons.jsx";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink, X } from "lucide-react";
import ProjectPreview from "./ProjectPreview.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { projects } from "../data/portfolioData.js";

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    dialogRef.current?.querySelector('button')?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const items = dialogRef.current?.querySelectorAll('a[href], button, [tabindex="0"]');
        if (!items?.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [onClose]);

  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-850 shadow-2xl sm:rounded-3xl"
      >
        {/* Header visual */}
        <div className={`relative bg-gradient-to-br ${project.gradient} px-7 pt-8 pb-10 sm:px-9`}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/30 text-slate-200 transition-colors hover:bg-black/50 hover:text-white"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black/30 ring-1 ring-white/15">
            <Icon className={`h-7 w-7 ${project.iconColor}`} aria-hidden="true" />
          </span>
          <h3 className="font-display mt-5 max-w-md text-2xl font-bold text-white">{project.title}</h3>
        </div>

        <div className="px-7 py-7 sm:px-9">
          <p className="text-[15px] leading-relaxed text-slate-400">{project.description}</p>

          <h4 className="mt-7 text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">Technologies</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-white/[0.09] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          <h4 className="mt-7 text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">Key Features</h4>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.07] pt-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View on GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live Demo
              </a>
            )}
            {!project.github && !project.demo && (
              <p className="text-sm text-slate-500">Source code is not publicly available for this project.</p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div
        className="absolute top-24 -left-40 h-[380px] w-[380px] rounded-full bg-blue-600/[0.06] blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Projects That Show My Craft"
          description="Personal projects built with Java, Android, and Firebase — each with a verified public repository on GitHub."
        />

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 2) * 0.12, ease: "easeOut" }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/25 hover:shadow-2xl hover:shadow-black/40"
              >
                {/* Visual header */}
                <div className={`relative bg-gradient-to-br ${project.gradient} px-7 pt-7 pb-8`}>
                  <div className="flex items-start justify-between">
                    <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-black/30 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
                      <Icon className={`h-6.5 w-6.5 ${project.iconColor}`} aria-hidden="true" />
                    </span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/30 text-slate-300 transition-all hover:border-white/40 hover:text-white"
                      >
                        <Github className="h-4.5 w-4.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <ProjectPreview id={project.id} />
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-black/30 px-2.5 py-1 font-mono text-[10.5px] font-medium text-slate-200 ring-1 ring-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-blue-300 sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{project.short}</p>

                  <ul className="mt-5 space-y-2">
                    {project.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-400">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {project.features.length > 3 && (
                    <p className="mt-2 pl-[26px] text-xs font-medium text-slate-500">
                      + {project.features.length - 3} more features
                    </p>
                  )}

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-400/[0.08] px-5 py-2.5 text-sm font-semibold text-blue-300 transition-all duration-300 hover:border-blue-400/50 hover:bg-blue-400/[0.14] hover:text-blue-200"
                      aria-haspopup="dialog"
                    >
                      View Details
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
