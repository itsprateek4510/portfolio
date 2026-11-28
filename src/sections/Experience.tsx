"use client";

import { motion } from "framer-motion";
import { Check, CircleDot, MapPin } from "lucide-react";
import Badge from "@/components/Badge";
import { experience } from "@/data/siteData";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-24 section-glow">
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="text-center mb-14"
        >
          <Badge icon={<CircleDot size={14} />}>Experience</Badge>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-white">Where I&apos;ve </span>
            <span className="font-serif italic text-text-secondary font-normal">
              Worked
            </span>
          </h2>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto text-[15px]">
            Backend and cloud roles — building dependable services, event-driven
            pipelines, and AI-powered products.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div
            className="absolute left-[15px] top-4 bottom-4 w-px bg-white/10 hidden md:block"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-6">
            {experience.map((job, i) => (
              <motion.article
                key={`${job.company}-${job.period}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 90,
                  damping: 20,
                  delay: i * 0.08,
                }}
                className="group relative rounded-[24px] border border-border-subtle bg-surface-card/80 backdrop-blur-md p-6 sm:p-8 card-glow hover:border-border-hover transition-colors duration-300 md:pl-14"
              >
                {/* Timeline node */}
                <span className="absolute left-0 top-8 hidden md:flex w-8 h-8 rounded-full border border-border-subtle bg-surface-elevated items-center justify-center text-accent-cyan">
                  <CircleDot size={14} />
                </span>

                <div className="relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white tracking-tight">
                        {job.role}
                      </h3>
                      <p className="text-sm text-text-secondary mt-1">
                        {job.company}
                      </p>
                    </div>
                    <span className="inline-flex self-start px-3 py-1 rounded-full border border-border-subtle bg-white/[0.03] text-xs text-text-muted whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 text-xs text-text-muted">
                    <MapPin size={13} />
                    {job.location}
                  </p>

                  <div className="divider my-5" />

                  <p className="text-[14px] text-text-secondary leading-relaxed">
                    {job.note}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[13px] text-text-muted leading-relaxed"
                      >
                        <Check
                          size={14}
                          className="mt-0.5 shrink-0 text-accent-cyan"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
