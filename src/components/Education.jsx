import { motion } from "framer-motion";
import { Award, CalendarDays, GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { education } from "../data/portfolioData.js";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="My undergraduate education in Information Technology."
        />

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 transition-all duration-300 hover:border-blue-400/25 sm:p-10"
        >
          <div
            className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-start">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/25">
              <GraduationCap className="h-8 w-8 text-white" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="font-display text-xl leading-snug font-bold text-white sm:text-2xl">{education.degree}</h3>
              <p className="mt-2 text-base font-medium text-blue-300">{education.college}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <span className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  {education.location}
                </span>
                <span className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
                  <CalendarDays className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  {education.duration}
                </span>
                <span className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
                  <Award className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  GPA: {education.gpa}
                </span>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
