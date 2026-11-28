import { motion } from "framer-motion";
import { Award, BadgeCheck, CalendarDays } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { certifications } from "../data/portfolioData.js";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Certifications & Learning"
          description="Formal certifications that support my foundation in programming, data analysis, and databases."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.article
              key={cert.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/25 hover:bg-white/[0.05]"
            >
              <div
                className="absolute -top-14 -right-14 h-32 w-32 rounded-full bg-blue-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/25 to-violet-500/25 ring-1 ring-white/10">
                  <Award className="h-5.5 w-5.5 text-blue-300" aria-hidden="true" />
                </span>
                <BadgeCheck className="h-5 w-5 text-slate-600 transition-colors group-hover:text-blue-400" aria-hidden="true" />
              </div>

              <h3 className="font-display relative mt-5 text-base leading-snug font-semibold text-white sm:text-lg">
                {cert.name}
              </h3>
              <p className="relative mt-2 text-sm text-slate-400">{cert.issuer}</p>

              <span className="relative mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300">
                <CalendarDays className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                {cert.date}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
