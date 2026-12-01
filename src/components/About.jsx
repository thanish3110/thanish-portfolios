import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, GraduationCap, Layers, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { personal } from "../data/portfolioData.js";

const factIcons = [Briefcase, Layers, Sparkles, GraduationCap];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="A Developer Focused on Practical Business Software"
          description="I build and maintain the kind of applications businesses run on — clean interfaces, reliable APIs, and well-structured databases."
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Left: narrative + focus areas */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="space-y-5 text-[15px] leading-relaxed text-slate-400 sm:text-base">
              {personal.aboutParagraphs.map((paragraph, i) => (
                <p key={i} className={i === 0 ? "text-slate-300" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            <h3 className="font-display mt-10 text-lg font-semibold text-white">What I Work On</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {personal.focusAreas.map((area) => (
                <li
                  key={area.title}
                  className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.05]"
                >
                  <CheckCircle2 className="h-5 w-5 text-blue-400 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-white">{area.title}</p>
                  <p className="mt-1.5 break-words text-sm leading-relaxed text-slate-400">{area.detail}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: profile card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="relative"
          >
            <div
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/12 to-violet-500/12 blur-xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850/90 p-7 sm:p-8">
              {/* Identity header */}
              <div className="flex items-center gap-5">
                <span className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-xl font-bold text-white shadow-lg shadow-blue-500/30">
                  {personal.initials}
                </span>
                <div>
                  <p className="font-display text-xl font-bold text-white">{personal.name}</p>
                  <p className="text-gradient text-sm font-semibold">{personal.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">JavaScript · AngularJS · ASP.NET · MS SQL Server</p>
                </div>
              </div>

              <div className="my-6 h-px bg-white/[0.07]" aria-hidden="true" />

              {/* Quick facts */}
              <dl className="space-y-4">
                {personal.quickFacts.map((fact, i) => {
                  const Icon = factIcons[i % factIcons.length];
                  return (
                    <div key={fact.label} className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04]">
                        <Icon className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">{fact.label}</dt>
                        <dd className="mt-0.5 text-sm font-medium text-slate-200">{fact.value}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>

              <div className="my-6 h-px bg-white/[0.07]" aria-hidden="true" />

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                {personal.highlights.map((item) => (
                  <div key={item.label} className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2 py-3.5">
                    <p className="font-display text-xl font-bold text-white sm:text-2xl">{item.value}</p>
                    <p className="mt-1 break-words text-[10px] leading-relaxed font-medium text-slate-500 uppercase sm:text-[11px]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
