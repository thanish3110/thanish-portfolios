import { motion } from "framer-motion";
import { Briefcase, CalendarDays, Check } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { experience } from "../data/portfolioData.js";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Journey"
          description="My current role in business application development, along with internship experience in Java and R programming."
        />

        <div className="relative">
          {/* Timeline spine */}
          <div
            className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-blue-500/50 via-indigo-500/30 to-violet-500/20 sm:left-[27px]"
            aria-hidden="true"
          />

          <ol className="space-y-10">
            {experience.map((job, i) => (
              <motion.li
                key={`${job.role}-${job.company}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline node */}
                <span
                  className={`absolute top-6 left-[19px] flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border sm:left-[27px] ${
                    job.current
                      ? "border-blue-400/50 bg-blue-500/20 shadow-lg shadow-blue-500/25"
                      : "border-white/10 bg-ink-800"
                  }`}
                  aria-hidden="true"
                >
                  <Briefcase className={`h-4.5 w-4.5 ${job.current ? "text-blue-300" : "text-slate-400"}`} />
                </span>

                <article
                  className={`rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                    job.current
                      ? "border-blue-400/25 bg-gradient-to-br from-blue-500/[0.08] to-violet-500/[0.05] shadow-xl shadow-blue-500/[0.06]"
                      : "border-white/[0.07] bg-white/[0.03] hover:border-white/[0.14]"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{job.role}</h3>
                      <p className="mt-1 text-sm font-medium text-blue-300">{job.company}</p>
                    </div>
                    <div className="flex flex-col items-start gap-2 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300">
                        <CalendarDays className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {job.period}
                      </span>
                      {job.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-emerald-300 uppercase ring-1 ring-emerald-400/30">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                          Current Role
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 space-y-2.5">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-400">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
