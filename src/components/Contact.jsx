import { Github, Linkedin } from "./SocialIcons.jsx";
import { useState } from "react";
import { motion } from "framer-motion";
import { Info, Mail, Phone, Send } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { personal } from "../data/portfolioData.js";

const inputClasses =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:border-blue-400/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-blue-400/20 focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSent(false);
  };

  /* No backend is configured, so the form composes an email in the
     visitor's own email app via a mailto: link. Nothing is stored. */
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact: ${form.subject || "New message"}`);
    const body = encodeURIComponent(
      `Hi Thanish,\n\n${form.message}\n\n— ${form.name}\n${form.email}`,
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      cta: "Send an email",
    },
    {
      icon: Phone,
      label: "Phone",
      value: personal.phoneDisplay,
      href: personal.phoneHref,
      cta: "Call me",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/thanishmohamedk",
      href: personal.linkedin,
      cta: "View profile",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/thanish3110",
      href: personal.github,
      cta: "View profile",
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div
        className="absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-violet-600/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work Together"
          description="Have a project, an opportunity, or just want to say hello? Reach out through any of these channels."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Contact methods */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-4"
          >
            {contactMethods.map((method) => {
              const Icon = method.icon;
              const external = method.href.startsWith("http");
              return (
                <a
                  key={method.label}
                  href={method.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-white/[0.05]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/25 to-violet-500/25 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5.5 w-5.5 text-blue-300" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold tracking-wider text-slate-500 uppercase">{method.label}</span>
                    <span className="mt-0.5 block break-all text-sm font-medium text-white sm:text-[15px]">{method.value}</span>
                  </span>
                  <span className="hidden shrink-0 text-xs font-medium text-blue-300 sm:block opacity-0 transition-opacity group-hover:opacity-100">
                    {method.cta} →
                  </span>
                </a>
              );
            })}

            <div className="flex items-start gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
              <p className="break-words text-sm leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-200">How the form works:</span> this site has no backend,
                so submitting opens your email app with the message pre-filled to{" "}
                <span className="text-slate-200">{personal.email}</span>. No data is stored or sent from this website.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="relative"
          >
            <div
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/10 to-violet-500/10 blur-xl"
              aria-hidden="true"
            />
            <form
              onSubmit={handleSubmit}
              className="relative rounded-3xl border border-white/10 bg-ink-850/90 p-7 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className={inputClasses}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className={inputClasses}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry"
                  className={inputClasses}
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Hi Thanish, I'd like to discuss..."
                  className={`${inputClasses} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/40 hover:brightness-110 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message via Email
              </button>

              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm font-medium text-emerald-300"
                  role="status"
                >
                  Your email app should now be open with the message ready to send.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
