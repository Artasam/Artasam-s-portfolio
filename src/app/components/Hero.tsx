import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Cpu,
  Download,
  Globe,
  Layers,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import photo from '../../assets/photo.jpeg';

function TypewriterLine({
  text,
  color,
  delay,
}: {
  text: string;
  color: string;
  delay: number;
}) {
  const [displayText, setDisplayText] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => setStarted(true), delay * 1000);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i));
      i++;
      if (i > text.length) {
        clearInterval(interval);
      }
    }, 18);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span className={color}>
      {displayText}
      {started && displayText.length < text.length && (
        <span className="inline-block w-1.5 h-3.5 bg-[#9be3d6] ml-1 translate-y-0.5 animate-pulse" />
      )}
    </span>
  );
}

const terminalLines = [
  { text: "stack = ['PyTorch', 'TensorFlow', 'LangChain']", color: 'text-[#9be3d6]' },
  { text: "ai = init_agentic_ai(model='gpt-4o', tools=True)", color: 'text-[#20bfa8]' },
  { text: "deploy(target='mlops-cloud', region='global')", color: 'text-[#9be3d6]' },
  { text: '# Artasam.Dev — shipping scalable AI since 2021', color: 'text-[#bdd3d3]/70' },
  { text: '$ status: Ready to build.', color: 'text-[#f5b041]' },
];

export function Hero() {
  return (
    <section className="bg-white p-2 sm:p-3 lg:p-4">
      <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#134143] text-white min-h-[calc(100svh-1rem)] sm:min-h-[calc(100svh-2rem)] flex flex-col justify-between">
        {/* PractiScale Radial Emerald/Cyan Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 58% at 54% 46%, rgba(32, 191, 168, 0.24), rgba(11, 107, 152, 0.14) 50%, transparent 78%)',
          }}
        />
        {/* Subtle Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(#9be3d6 1px, transparent 1px), linear-gradient(90deg, #9be3d6 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        <div className="relative z-10 max-w-[1264px] w-full mx-auto px-5 sm:px-8 lg:px-11 pt-20 sm:pt-24 pb-5 sm:pb-7 flex-1 flex flex-col justify-between gap-4 sm:gap-6">
          {/* PractiScale Hero Topline */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#3d7375]/75">
            <span className="ps-eyebrow text-[#bdd3d3] inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9be3d6] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#20bfa8]" />
              </span>
              AI/ML Solutions &amp; Engineering
            </span>
            <span className="ps-eyebrow text-[#bdd3d3]">Islamabad · Remote</span>
          </div>

          {/* 3-Column Editorial Stage */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center my-auto py-2">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5"
            >
              <h1 className="font-display font-semibold text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] tracking-[-0.05em] text-white">
                Building the <br className="hidden sm:block" />
                Future of <span className="text-[#9be3d6]">AI.</span>
              </h1>

              <p className="mt-4 text-[16px] leading-[1.6] text-[#bdd3d3] max-w-[44ch]">
                Specializing in scalable machine learning systems, agentic AI solutions, and
                end-to-end MLOps pipelines. Delivering enterprise-grade intelligence.
              </p>

              {/* Primary + Resume/CV Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="ps-action border-[#d6e6e6]/90"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="/Artasam_Bin_Rashid_Resume.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-4 rounded-[12px] bg-[#1c5052]/80 border border-[#3d7375] text-white text-[14px] font-bold hover:border-[#9be3d6] hover:bg-[#265f61] transition-all"
                >
                  <Download className="w-4 h-4 text-[#9be3d6]" />
                  <span>Resume</span>
                </a>

                <a
                  href="/Artasam_CV.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-4 rounded-[12px] bg-[#1c5052]/80 border border-[#3d7375] text-white text-[14px] font-bold hover:border-[#9be3d6] hover:bg-[#265f61] transition-all"
                >
                  <Download className="w-4 h-4 text-[#9be3d6]" />
                  <span>CV</span>
                </a>
              </div>
            </motion.div>

            {/* Center Visual: Portrait + Interactive Terminal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-5 flex flex-col gap-3"
            >
              {/* Engineer Profile Card */}
              <div className="relative flex items-center gap-4 p-4 rounded-[18px] bg-[#1c5052]/75 backdrop-blur-md border border-[#3d7375] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.55)]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[14px] overflow-hidden border-2 border-[#9be3d6] shrink-0 bg-[#0b3035]">
                  <img
                    src={photo}
                    alt="Artasam Bin Rashid"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="ps-eyebrow text-[#9be3d6] block">Expert AI/ML Engineer</span>
                  <p className="font-display font-semibold text-lg sm:text-xl text-white tracking-[-0.02em] truncate">
                    Artasam Bin Rashid
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {[
                      { icon: Layers, label: 'ML Pipelines' },
                      { icon: Cpu, label: 'Agentic AI' },
                      { icon: Globe, label: 'Scalable Systems' },
                    ].map((cap) => {
                      const Icon = cap.icon;
                      return (
                        <span
                          key={cap.label}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#134143] border border-[#3d7375] text-[11px] font-medium text-[#bdd3d3]"
                        >
                          <Icon className="w-3 h-3 text-[#9be3d6]" />
                          {cap.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Signature Terminal Window */}
              <div className="rounded-[18px] bg-[#0b3035]/90 backdrop-blur-md border border-[#3d7375] shadow-[0_22px_50px_-22px_rgba(0,0,0,0.65)] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[#3d7375]/70 flex items-center justify-between bg-[#134143]/70">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#f5b041]/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9be3d6]/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#20bfa8]/75" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#bdd3d3]">
                    <TerminalIcon className="w-3 h-3 text-[#9be3d6]" />
                    <span>artasam.py — python3</span>
                  </div>
                  <div className="w-8" />
                </div>

                <div className="p-4 font-mono text-[12px] sm:text-[13px] leading-relaxed min-h-[144px]">
                  {terminalLines.map((line, i) => (
                    <div key={i} className="mb-1.5 flex gap-2.5">
                      <span className="text-[#3d7375] select-none">{i + 1}</span>
                      <TypewriterLine
                        text={line.text}
                        color={line.color}
                        delay={0.6 + i * 0.9}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Aside (PractiScale .hero-aside) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="hidden lg:flex lg:col-span-2 flex-col items-end text-right gap-4"
            >
              <p className="text-[19px] font-medium leading-[1.35] text-white">
                ML Pipelines.
                <br />
                Agentic AI.
                <br />
                Enterprise RAG.
                <br />
                MLOps.
              </p>
              <div className="w-20 h-px bg-[#3d7375]" />
              <p className="text-[14px] leading-[1.5] text-[#bdd3d3]">
                Systems that scale.
                <br />
                Intelligence that ships.
              </p>
            </motion.div>
          </div>

          {/* Bottom Bar: Trust Cards (Left) + Scroll Chapter Button (Right) */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-4 border-t border-[#3d7375]/60">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full sm:w-auto">
              <div className="px-4 py-3 rounded-[13px] bg-[#1c5052]/65 backdrop-blur-md border border-[#3d7375]/80">
                <div className="font-mono text-[24px] sm:text-[29px] leading-[34px] tracking-[-0.055em] text-[#f5b041] tabular-nums">
                  ~79M+
                </div>
                <div className="text-[12px] sm:text-[13px] leading-[18px] text-white mt-0.5">
                  Rows audited at FlyRank AI
                </div>
              </div>

              <div className="px-4 py-3 rounded-[13px] bg-[#1c5052]/65 backdrop-blur-md border border-[#3d7375]/80">
                <div className="font-mono text-[24px] sm:text-[29px] leading-[34px] tracking-[-0.055em] text-[#f5b041] tabular-nums">
                  60+ Days
                </div>
                <div className="text-[12px] sm:text-[13px] leading-[18px] text-white mt-0.5">
                  Autonomous CI/CD uptime
                </div>
              </div>
            </div>

            <a
              href="#about"
              className="group self-end grid grid-cols-[minmax(0,1fr)_44px] items-center gap-4 text-right"
            >
              <div>
                <span className="ps-eyebrow text-[#bdd3d3] block">Explore Architecture</span>
                <span className="text-[15px] font-semibold text-white group-hover:text-[#9be3d6] transition-colors">
                  Engineering Portfolio
                </span>
              </div>
              <span className="w-[44px] h-[44px] rounded-full border border-[#3d7375] bg-[#1c5052]/60 flex items-center justify-center text-white group-hover:border-[#9be3d6] group-hover:bg-[#9be3d6] group-hover:text-[#134143] transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
