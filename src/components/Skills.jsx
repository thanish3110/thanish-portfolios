import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { skillCategories, skillLevelLabels } from "../data/portfolioData.js";

const levelStyles = {
  primary: "border-blue-400/30 bg-blue-400/10 text-blue-300",
  working: "border-violet-400/30 bg-violet-400/10 text-violet-300",
  familiar: "border-slate-400/25 bg-slate-400/10 text-slate-400",
};

const levelDots = {
  primary: "bg-blue-400",
  working: "bg-violet-400",
  familiar: "bg-slate-500",
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      {/* Soft backdrop */}
      <div
        className="absolute top-0 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-600/[0.07] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="My Technical Toolkit"
          description="Technologies I use in professional work, organized by category. Levels reflect real working experience — no inflated percentages."
        />

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-center justify-center gap-3"
        >
          {Object.entries(skillLevelLabels).map(([key, label]) => (
            <span
              key={key}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${levelStyles[key]}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${levelDots[key]}`} aria-hidden="true" />
              {label}
            </span>
          ))}
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: "easeOut" }}
                className="group flex flex-col rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/25 hover:bg-white/[0.05] hover:shadow-xl hover:shadow-black/30 sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/25 to-violet-500/25 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5.5 w-5.5 text-blue-300" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-white sm:text-lg">{category.title}</h3>
                </div>

                <ul className="mt-6 flex-1 space-y-1">
                  {category.skills.map((skill) => (
                    <li
                      key={`${category.title}-${skill.name}`}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 rounded-lg px-2.5 py-2 transition-colors hover:bg-white/[0.04]"
                    >
                      <span className="flex items-center gap-2.5 text-sm text-slate-300">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${levelDots[skill.level]}`} aria-hidden="true" />
                        {skill.name}
                      </span>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${levelStyles[skill.level]}`}
                      >
                        {skillLevelLabels[skill.level]}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
