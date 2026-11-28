import { Github, Linkedin } from "./SocialIcons.jsx";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Database, Download, Mail, Server, Braces } from "lucide-react";
import { personal } from "../data/portfolioData.js";

/* Typewriter that cycles through the primary stack */
function useTypewriter(words, typeSpeed = 70, deleteSpeed = 38, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, 150);
    } else {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.12 * i, ease: "easeOut" },
  }),
};

export default function Hero() {
  const typed = useTypewriter(personal.heroStack);

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Backdrop */}
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -left-40 h-[380px] w-[380px] rounded-full bg-violet-600/12 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 bottom-0 h-[360px] w-[360px] rounded-full bg-indigo-500/10 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid grid-cols-1 max-w-7xl items-center gap-14 px-5 pt-36 pb-24 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-44 lg:pb-32">
        {/* -------- Left: intro -------- */}
        <div>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {personal.title} · Business Application Development
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display mt-7 text-[2.6rem] leading-[1.05] font-bold tracking-tight text-white sm:text-6xl lg:text-[3.8rem]"
          >
            {personal.name.split(" ").slice(0, -2).join(" ")} {" "}
            <span className="whitespace-nowrap">{personal.name.split(" ").slice(-2).join(" ")}</span>
            <span className="text-gradient mt-2 block">{personal.title}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 font-mono text-base text-slate-300 sm:text-lg"
            aria-label={`Primary technologies: ${personal.heroStack.join(", ")}`}
          >
            <span className="text-slate-500">&gt;_</span>{" "}
            <span className="text-blue-300">{typed}</span>
            <span className="animate-blink ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-blue-400" aria-hidden="true" />
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-5 max-w-xl text-lg leading-relaxed text-slate-400"
          >
            {personal.tagline}
          </motion.p>
          <p className="mt-4 text-xs leading-6 text-slate-400">{personal.heroStack.join("  |  ")}</p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/40 hover:brightness-110"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-10 flex items-center gap-3"
          >
            <span className="text-xs font-medium tracking-wide text-slate-500 uppercase">Connect</span>
            <span className="h-px w-10 bg-white/10" aria-hidden="true" />
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40 hover:text-white"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40 hover:text-white"
            >
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send an email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40 hover:text-white"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* -------- Right: code editor visual -------- */}
        <motion.div
          initial={{ opacity: 0, y: 36, rotate: 1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          {/* Glow behind editor */}
          <div
            className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-indigo-500/10 to-violet-500/20 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-850/90 shadow-2xl shadow-black/50">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" aria-hidden="true" />
              <span className="ml-3 font-mono text-xs text-slate-400">Developer.cs</span>
              <span className="ml-auto hidden rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] tracking-wider text-slate-400 uppercase sm:block">
                C# · .NET
              </span>
            </div>

            {/* Code */}
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]" aria-label="Code snippet representing Thanish Mohamed K's primary stack">
              <code>
                <span className="text-slate-500">{"// Thanish Mohamed K — Software Developer"}</span>{"\n"}
                <span className="text-fuchsia-400">public class</span> <span className="text-blue-300">Developer</span>
                {"\n{"}
                {"\n    "}
                <span className="text-fuchsia-400">public string</span> <span className="text-slate-200">Name</span>{" "}
                <span className="text-slate-500">{"{ get; }"}</span> = <span className="text-amber-300">"Thanish Mohamed K"</span>;
                {"\n    "}
                <span className="text-fuchsia-400">public string[]</span> <span className="text-slate-200">PrimaryStack</span> = {"{"}
                {"\n        "}
                <span className="text-amber-300">"JavaScript"</span>, <span className="text-amber-300">"AngularJS"</span>,
                {"\n        "}
                <span className="text-amber-300">"ASP.NET C# Web API"</span>, <span className="text-amber-300">"MS SQL Server"</span>
                {"\n    "}
                {"}"};
                {"\n    "}
                <span className="text-fuchsia-400">public bool</span> <span className="text-slate-200">ProblemSolver</span> {"=> "}
                <span className="text-cyan-300">true</span>;
                {"\n}"}
              </code>
            </pre>

            {/* Status bar */}
            <div className="flex items-center gap-4 border-t border-white/[0.07] bg-white/[0.03] px-5 py-2.5 font-mono text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" /> ERP · CRM · HRMS
              </span>
              <span className="ml-auto hidden sm:block">SQL Server · Stored Procedures</span>
            </div>
          </div>

          {/* Floating tech chips */}
          <div className="animate-float absolute -top-5 -right-3 hidden items-center gap-2 rounded-xl border border-white/10 bg-ink-800/90 px-3.5 py-2.5 shadow-xl shadow-black/40 backdrop-blur sm:flex" aria-hidden="true">
            <Braces className="h-4 w-4 text-blue-400" />
            <span className="text-xs font-semibold text-slate-200">AngularJS</span>
          </div>
          <div className="animate-float-slow absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-white/10 bg-ink-800/90 px-3.5 py-2.5 shadow-xl shadow-black/40 backdrop-blur sm:flex" aria-hidden="true">
            <Server className="h-4 w-4 text-violet-400" />
            <span className="text-xs font-semibold text-slate-200">ASP.NET Web API</span>
          </div>
          <div className="animate-float absolute top-1/2 -right-6 hidden items-center gap-2 rounded-xl border border-white/10 bg-ink-800/90 px-3.5 py-2.5 shadow-xl shadow-black/40 backdrop-blur md:flex" style={{ animationDelay: "1.4s" }} aria-hidden="true">
            <Database className="h-4 w-4 text-cyan-400" />
            <span className="text-xs font-semibold text-slate-200">MS SQL Server</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-slate-500 transition-colors hover:text-slate-300 lg:flex"
        aria-label="Scroll down to About section"
      >
        <span className="text-[10px] font-medium tracking-[0.25em] uppercase">Scroll</span>
        <ChevronDown className="animate-bounce-soft h-5 w-5" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
