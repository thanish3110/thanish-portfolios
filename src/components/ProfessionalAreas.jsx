import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { professionalAreas } from "../data/portfolioData.js";

export default function ProfessionalAreas() {
  return (
    <section id="areas" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Professional Development Areas"
          title="Where I Apply My Skills"
          description="Areas of professional work in business application development — the systems I build and maintain day to day."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {professionalAreas.map((area, i) => {
            const Icon = area.icon;
            return (
              <motion.article
                key={area.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400/30 hover:bg-white/[0.05]"
              >
                {/* Hover glow */}
                <div
                  className="absolute -top-16 -right-16 h-36 w-36 rounded-full bg-violet-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/25 to-violet-500/25 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5.5 w-5.5 text-violet-300" aria-hidden="true" />
                </span>
                <h3 className="font-display relative mt-5 text-[15px] leading-snug font-semibold text-white sm:text-base">
                  {area.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-slate-400">{area.description}</p>
              </motion.article>
            );
          })}

          {/* Closing card */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
            className="group flex flex-col justify-center rounded-3xl border border-blue-400/25 bg-gradient-to-br from-blue-500/[0.12] to-violet-500/[0.1] p-6"
          >
            <p className="font-display text-base leading-snug font-semibold text-white">
              Always learning, always building.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              I enjoy solving technical problems and exploring new technologies to build practical software solutions.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
