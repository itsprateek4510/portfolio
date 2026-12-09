"use client";

import { motion } from "framer-motion";
import { Code } from "lucide-react";
import Image from "next/image";
import Badge from "@/components/Badge";
import { personalInfo } from "@/data/siteData";

function handleFrom(url: string): string {
  return url.replace(/\/+$/, "").split("/").pop() ?? "";
}

const leetcodeHandle = handleFrom(personalInfo.social.leetcode);
const codeforcesHandle = handleFrom(personalInfo.social.codeforces);

interface CodingCard {
  title: string;
  source: string;
  handle: string;
  href: string;
  /** Live-generated stat card rendered in a miniature browser frame. */
  src: string;
  width: number;
  height: number;
  accent: string;
}

const cards: CodingCard[] = [
  {
    title: "LeetCode",
    source: `leetcode.com/${leetcodeHandle}`,
    handle: leetcodeHandle,
    href: personalInfo.social.leetcode,
    src: `https://leetcard.jacoblin.cool/${leetcodeHandle}?theme=dark&ext=heatmap`,
    width: 500,
    height: 320,
    accent: "#ffa116",
  },
  {
    title: "Codeforces",
    source: `codeforces.com/profile/${codeforcesHandle}`,
    handle: codeforcesHandle,
    href: personalInfo.social.codeforces,
    src: `https://codeforces-readme-stats.vercel.app/api/card?username=${codeforcesHandle}&theme=dark`,
    width: 380,
    height: 290,
    accent: "#4d9fff",
  },
];

export default function CodingProfiles() {
  return (
    <section id="coding" className="relative px-6 py-24 section-glow">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="max-w-2xl"
        >
          <Badge icon={<Code size={14} />}>Competitive Programming</Badge>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            <span className="text-white">Coding </span>
            <span className="font-serif italic font-normal text-text-secondary">
              Profiles
            </span>
          </h2>
          <p className="mt-4 text-text-muted text-[15px] leading-relaxed">
            Live stats from my LeetCode and Codeforces profiles — ratings,
            problems solved, and recent activity.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {cards.map((card, i) => (
            <motion.a
              key={card.title}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                type: "spring",
                stiffness: 90,
                damping: 20,
                delay: i * 0.08,
              }}
              className="group relative rounded-[24px] border border-border-subtle bg-surface-card/70 backdrop-blur-md p-5 hover:border-border-hover hover:-translate-y-1 transition-all duration-500 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: card.accent }}
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {card.title}
                  </h3>
                </div>
                <span className="text-[12px] text-text-muted truncate max-w-[60%]">
                  {card.source}
                </span>
              </div>

              {/* Miniature view */}
              <div className="rounded-xl border border-border-subtle bg-surface overflow-hidden">
                <Image
                  src={card.src}
                  alt={`${card.title} stats for ${card.handle}`}
                  width={card.width}
                  height={card.height}
                  unoptimized
                  className="w-full h-auto"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-[12px] text-text-muted">
                  Live-updating profile card
                </span>
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-text-secondary group-hover:text-white transition-colors">
                  View profile
                  <span aria-hidden="true">↗</span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
