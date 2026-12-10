"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  CircleDot,
  MessageCircle,
} from "lucide-react";
import { XIcon, InstagramIcon, LinkedinIcon, GithubIcon, EmailIcon } from "@/components/SocialIcons";
import Badge from "@/components/Badge";
import { personalInfo, contactServices, footerLinks } from "@/data/siteData";
import { scrollToSection } from "@/lib/scroll";

export default function Contact() {
  return (
    <>
      {/* Contact CTA section */}
      <section id="contact" className="relative px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="relative z-10 max-w-7xl mx-auto rounded-[40px] border border-border-subtle bg-surface-card/70 backdrop-blur-md card-glow overflow-hidden"
        >
          {/* Graph-paper grid: minor cells, major rules, and dots at every major intersection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: [
                "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px)",
                "linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                "linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px)",
                "linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)",
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.22) 1px, transparent 1px)",
              ].join(", "),
              backgroundSize:
                "24px 24px, 24px 24px, 120px 120px, 120px 120px, 120px 120px",
              backgroundPosition: "0 0, 0 0, 0 0, 0 0, -1px -1px",
              maskImage:
                "radial-gradient(ellipse 90% 80% at 50% 45%, black 30%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 80% at 50% 45%, black 30%, transparent 100%)",
            }}
          />
          {/* Cool static bloom so the grid reads as a lit sheet of paper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 w-[420px] h-[420px] rounded-full opacity-40 blur-[110px]"
            style={{ background: "rgba(139, 92, 246, 0.35)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 w-[380px] h-[380px] rounded-full opacity-30 blur-[110px]"
            style={{ background: "rgba(56, 189, 248, 0.35)" }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 p-8 md:p-12">
            {/* Left — Content */}
            <div>
              <Badge icon={<CircleDot size={14} />}>Let&apos;s Connect</Badge>

              <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                Let&apos;s Build
                <br />
                Something{" "}
                <span className="text-text-secondary font-normal">
                  Together
                </span>
              </h2>

              <div className="divider my-8" />

              {/* Services list */}
              {contactServices.map((service, i) => (
                <div key={service.title}>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {service.description}
                  </p>
                  {i < contactServices.length - 1 && (
                    <div className="divider my-6" />
                  )}
                </div>
              ))}

              {/* Contact details */}
              <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-border-subtle">
                <p className="text-xs text-text-muted uppercase tracking-wider mb-1 font-semibold">Reach out</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-accent-blue hover:text-white transition-colors text-sm font-medium"
                >
                  {personalInfo.email}
                </a>
                <p className="mt-2 text-sm text-text-muted">
                  or call{" "}
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                    className="text-accent-blue hover:text-white transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </p>
                <div className="mt-3 flex flex-wrap gap-4">
                  <a
                    href={personalInfo.social.codeforces}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-text-muted hover:text-white transition-colors"
                  >
                    Codeforces ↗
                  </a>
                  <a
                    href={personalInfo.social.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-text-muted hover:text-white transition-colors"
                  >
                    LeetCode ↗
                  </a>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full bg-white/10 border border-border-subtle text-white text-sm font-medium hover:bg-white/15 hover:border-border-hover transition-all hover:scale-105 inline-flex items-center gap-2"
                >
                  <GithubIcon size={16} />
                  View GitHub
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="px-7 py-3.5 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-all hover:scale-105"
                >
                  Get In Touch
                </a>
                <a
                  href={personalInfo.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full bg-white/10 border border-border-subtle text-white text-sm font-medium hover:bg-white/15 hover:border-border-hover transition-all hover:scale-105 inline-flex items-center gap-2"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Right — Name logo */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-[320px] aspect-[11/20] rounded-3xl overflow-hidden border border-border-subtle bg-gradient-to-b from-white/[0.05] to-transparent">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(60% 45% at 50% 42%, rgba(139,92,246,0.18) 0%, transparent 72%)",
                  }}
                />
                <Image
                  src="/prateek-name-logo.png"
                  alt={personalInfo.name}
                  fill
                  className="relative object-contain px-8 pt-9 pb-16"
                  sizes="(max-width: 1024px) 0px, 320px"
                />
                <div className="absolute inset-x-0 bottom-0 border-t border-white/[0.06] bg-black/25 backdrop-blur-sm px-4 py-3.5 text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-text-secondary">
                    {personalInfo.name}
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-text-muted">
                    {personalInfo.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Top row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
            <h3 className="text-lg font-bold text-white">
              {personalInfo.name}
            </h3>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-text-muted hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-text-muted hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href={personalInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-text-muted hover:text-white transition-colors"
                aria-label="X (Twitter)"
              >
                <XIcon size={20} />
              </a>
              <a
                href={personalInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-text-muted hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href={personalInfo.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-text-muted hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 text-text-muted hover:text-white transition-colors"
                aria-label="Email"
              >
                <EmailIcon size={20} />
              </a>
            </div>
          </div>

          <div className="divider" />

          {/* Bottom links */}
          <div className="flex flex-wrap gap-6 mt-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-sm text-accent-blue hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="mt-8 text-sm text-text-muted leading-relaxed">
            © 2026 {personalInfo.name}
            <br />
            Built with Next.js and deployed on Vercel
          </p>
        </div>
      </footer>
    </>
  );
}
