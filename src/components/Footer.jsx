import { Github, Linkedin } from "./SocialIcons.jsx";
import { ArrowUp, Mail } from "lucide-react";
import { navLinks, personal } from "../data/portfolioData.js";

const year = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="relative border-t border-white/[0.07] bg-ink-900/60">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label="Back to top">
              <span className="font-display flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-base font-bold text-white">
                {personal.initials}
              </span>
              <span className="leading-tight">
                <span className="font-display block text-[15px] font-semibold text-white">{personal.name}</span>
                <span className="block text-xs text-slate-400">{personal.title}</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">{personal.tagline}</p>
            <div className="mt-6 flex items-center gap-3">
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
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">Quick Links</h3>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-sm text-slate-400 transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact summary */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">Get In Touch</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>
                <a href={`mailto:${personal.email}`} className="break-all transition-colors hover:text-white">
                  {personal.email}
                </a>
              </li>
              <li>
                <a href={personal.phoneHref} className="break-all transition-colors hover:text-white">
                  {personal.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={personal.resumeUrl} download={personal.resumeFileName} className="break-all transition-colors hover:text-white">
                  Download Resume (PDF)
                </a>
              </li>
            </ul>
            <a
              href="#home"
              className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-300 transition-all hover:border-white/25 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Top
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-7 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {personal.name}. All rights reserved.
          </p>
          <p>
            Built with <span className="text-slate-300">React</span>, <span className="text-slate-300">Vite</span>,{" "}
            <span className="text-slate-300">Tailwind CSS</span> &amp; <span className="text-slate-300">Framer Motion</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
