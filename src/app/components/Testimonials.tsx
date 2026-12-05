import { motion } from 'motion/react';
import {
  Brain,
  Code2,
  Database,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Workflow,
  Zap,
} from 'lucide-react';

const impactMetrics = [
  {
    value: '~79M+',
    label: 'Data Rows Audited',
    detail: 'Distributed DuckDB & SQL processing across 40 enterprise clients at FlyRank AI',
    icon: Database,
  },
  {
    value: '60+ Days',
    label: 'Autonomous Uptime',
    detail: 'Zero-intervention multi-agent & CI/CD retraining pipelines in production',
    icon: Workflow,
  },
  {
    value: '1.73x Lift',
    label: 'Precision Improvement',
    detail: '0.75 Precision@20 on unseen enterprise domains with zero-leakage evaluation',
    icon: TrendingUp,
  },
  {
    value: '< 1s',
    label: 'Inference Latency',
    detail: 'Sub-second real-time API scoring, ATS matching & semantic embeddings',
    icon: Zap,
  },
];

const achievements = [
  {
    icon: Trophy,
    category: 'Academic',
    title: 'BS Artificial Intelligence',
    metric: '3.0+ CGPA',
    description:
      'Specialized in Neural Networks, Agentic AI, and Scalable Systems at NUML University.',
    initials: 'NU',
  },
  {
    icon: Brain,
    category: 'Innovation',
    title: 'Agentic AI Architect',
    metric: '4+ Major Systems',
    description:
      'Engineered production-grade AI solutions from computer vision to autonomous reasoning agents.',
    initials: 'AI',
  },
  {
    icon: BriefcaseIcon,
    category: 'Experience',
    title: 'Industry Specialist',
    metric: '2+ Placements',
    description:
      'Delivered measurable impact at top-tier firms like 10Pearls and DAM TECHHUB.',
    initials: 'IN',
  },
  {
    icon: Code2,
    category: 'Tech Stack',
    title: 'Full-Stack ML Engineer',
    metric: '25+ Tools',
    description:
      'Expertise in the modern AI ecosystem: PyTorch, LangChain, MLOps, and Cloud Infrastructure.',
    initials: 'ML',
  },
];

const skills = [
  { name: 'Prompt Engineering & LLMs', level: 92 },
  { name: 'Machine Learning', level: 90 },
  { name: 'Natural Language Processing', level: 88 },
  { name: 'Agentic AI (LangChain & LangGraph)', level: 85 },
  { name: 'RAG & Vector Search', level: 85 },
  { name: 'MLOps & CI/CD', level: 82 },
  { name: 'Computer Vision', level: 80 },
  { name: 'Scalable Architectures', level: 78 },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative">
      {/* PractiScale Section 5 — "The Proof" Deep-Teal Showcase (#134143) */}
      <div className="bg-[#134143] text-white py-24 sm:py-32 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 48% at 50% 42%, rgba(32, 191, 168, 0.16), transparent 72%)',
          }}
        />

        <div className="max-w-[1264px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="max-w-2xl mb-12 sm:mb-16"
          >
            <span className="ps-eyebrow text-[#bdd3d3] block mb-3">
              The Proof • Engineering Excellence
            </span>
            <h2 className="ps-section-title text-white">
              Measurable <span className="text-[#9be3d6]">Impact.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#bdd3d3] max-w-[40ch]">
              Production systems audited at warehouse scale, validated with zero-leakage temporal
              evaluation harnesses.
            </p>
          </motion.div>

          {/* Centerpiece Laptop / Telemetry Display (PractiScale #the-proof centerpiece) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mb-16 sm:mb-20"
          >
            <div className="rounded-[22px] bg-[#0b3035] border-2 border-[#3d7375] p-5 sm:p-8 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#3d7375]/75">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#20bfa8]" />
                  <span className="font-mono text-xs text-[#bdd3d3]">
                    Artasam.Dev / Production Telemetry
                  </span>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#1c5052] text-[#9be3d6] border border-[#3d7375]">
                  Zero-Leakage Verified
                </span>
              </div>

              <div className="text-center py-4 sm:py-6">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#bdd3d3] mb-2">
                  Unseen Enterprise Domain Ranking Benchmark
                </p>
                <div className="font-display font-semibold text-4xl sm:text-6xl tracking-[-0.04em] text-[#f5b041] tabular-nums">
                  0.75 Precision@20
                </div>
                <p className="mt-3 text-sm sm:text-base text-[#bdd3d3] max-w-lg mx-auto">
                  1.73x precision lift across 92,548 audited pages and 40 enterprise clients —
                  preventing a 50-percentage-point memorization trap before deployment.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 4-Column Bottom Stats Strip with #3d7375 top hairline */}
          <div className="pt-10 sm:pt-12 border-t border-[#3d7375] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div className="font-display font-semibold text-[32px] sm:text-[42px] leading-none tracking-[-0.03em] text-[#f5b041] tabular-nums">
                  {metric.value}
                </div>
                <h3 className="mt-3 text-sm font-bold text-white uppercase tracking-[0.04em]">
                  {metric.label}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#bdd3d3]">
                  {metric.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Light Editorial Highlight Cards + Core Competencies (#ffffff) */}
      <div className="bg-white py-24 sm:py-28 text-[#134143]">
        <div className="max-w-[1264px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="ps-eyebrow text-[#46565b] block mb-3">
              Verified Track Record
            </span>
            <h2 className="ps-section-title text-[#134143]">
              Highlights, in verified milestones.
            </h2>
          </div>

          {/* 4 Achievement Cards (PractiScale Testimonial Card Geometry) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="group relative bg-[#f3f6f6] border border-[#cfd8da] rounded-[20px] p-6 sm:p-7 flex flex-col justify-between overflow-hidden hover:border-[#0f8272] hover:bg-white transition-all shadow-[0_14px_34px_-26px_rgba(19,65,67,0.22)]"
                >
                  {/* Subtle Watermark Icon */}
                  <Icon
                    aria-hidden="true"
                    className="absolute -right-4 -bottom-4 w-28 h-28 text-[#9be3d6]/30 pointer-events-none"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <span className="ps-eyebrow text-[#0f8272] font-semibold">
                        {achievement.category}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-white border border-[#cfd8da] flex items-center justify-center text-[#134143] group-hover:border-[#0f8272] group-hover:text-[#0f8272] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="font-display font-semibold text-2xl text-[#0d77a9] tracking-[-0.03em] mb-2">
                      {achievement.metric}
                    </div>
                    <p className="text-[14px] leading-[1.6] text-[#46565b]">
                      {achievement.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-[#cfd8da] flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#134143] text-[#9be3d6] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {achievement.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-sans text-[15px] font-bold text-[#134143] leading-tight truncate">
                        {achievement.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Skills Competency Bars */}
          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="md:col-span-5"
            >
              <span className="ps-eyebrow text-[#0f8272] block mb-3">Core Competencies</span>
              <h3 className="ps-section-title text-[#134143] mb-5">
                Depth across the modern AI stack.
              </h3>
              <p className="text-[16px] leading-[1.6] text-[#46565b] mb-7">
                Specialized expertise in building the next generation of reasoning-driven AI
                systems and scalable ML infrastructures.
              </p>

              <div className="inline-flex items-center gap-3 px-5 py-3.5 bg-[#e4f4f1] border border-[#9be3d6] rounded-[12px]">
                <ShieldCheck className="text-[#0f8272] w-5 h-5" />
                <span className="font-mono text-xs font-bold text-[#134143] uppercase tracking-[0.06em]">
                  Enterprise Ready
                </span>
              </div>
            </motion.div>

            <div className="md:col-span-7 bg-[#f3f6f6] border border-[#cfd8da] rounded-[20px] p-6 sm:p-9 space-y-5">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-end gap-4">
                    <span className="text-sm font-bold text-[#134143]">{skill.name}</span>
                    <span className="font-mono text-xs text-[#46565b] tabular-nums">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-white border border-[#cfd8da]/70 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      viewport={{ once: true }}
                      className="h-full rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #0f8272, #0b6b98)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BriefcaseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}
