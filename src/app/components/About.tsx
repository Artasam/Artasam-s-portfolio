import { motion } from 'motion/react';
import {
  Award,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  GraduationCap,
  Layers,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';

const valuePillars = [
  {
    step: '01',
    title: 'Autonomous LLM Agents & Orchestration',
    subtitle: 'Beyond Toy Demos',
    icon: Brain,
    description:
      'Designing stateful multi-agent workflows with LangGraph (7-node StateGraphs and ReAct loops). Implementing dynamic switching across Groq LLMs with per-model TPM token budgets and multi-tier safety validation for reliable autonomous execution.',
    tags: ['LangGraph', 'ReAct Loops', 'Multi-Agent StateGraph', 'Groq API', 'Prompt Evals'],
    tiltClass: 'lg:-rotate-[2.5deg] lg:hover:rotate-0',
  },
  {
    step: '02',
    title: 'Production MLOps & Data Integrity',
    subtitle: 'Zero-Leakage Systems',
    icon: Server,
    description:
      'Eliminating silent production failures through zero-leakage temporal evaluation harnesses (preventing critical 50% memorization traps). Automating model registries with Hopsworks Feature Store and GitHub Actions CI/CD to eliminate manual retraining.',
    tags: ['Hopsworks', 'GitHub Actions CI/CD', 'DuckDB', 'SHAP Explainability', 'FastAPI / Docker'],
    tiltClass: 'lg:translate-y-0',
  },
  {
    step: '03',
    title: 'Enterprise Automation & Measurable ROI',
    subtitle: 'Impact-Driven Engineering',
    icon: Zap,
    description:
      'Translating complex model outputs into automated content playbooks with interpretable reason codes and 5-step human-in-the-loop review frameworks. Building trigger-based automation workflows covering ATS simulation and financial risk scoring.',
    tags: ['Human-in-the-Loop', 'ActivePieces', 'ATS Simulation', 'Risk Modeling', 'Stable Diffusion'],
    tiltClass: 'lg:rotate-[2.5deg] lg:hover:rotate-0',
  },
];

const skillCategories = [
  {
    category: 'LLM Orchestration & Agents',
    skills: [
      { name: 'LangGraph', icon: Layers },
      { name: 'LangChain', icon: GitBranch },
      { name: 'RAG Pipelines', icon: Database },
      { name: 'Prompt Engineering', icon: Brain },
      { name: 'LLM Evals', icon: ShieldCheck },
      { name: 'OpenAI API', icon: Sparkles },
      { name: 'Groq API (GPT-OSS-120B)', icon: Zap },
      { name: 'S-BERT Embeddings', icon: Search },
    ],
  },
  {
    category: 'MLOps & Automation Pipelines',
    skills: [
      { name: 'Hopsworks Feature Store', icon: Database },
      { name: 'GitHub Actions CI/CD', icon: GitBranch },
      { name: 'Docker', icon: Layers },
      { name: 'FastAPI', icon: Zap },
      { name: 'Streamlit', icon: Code2 },
      { name: 'MLflow', icon: Cloud },
      { name: 'ActivePieces Workflows', icon: Workflow },
      { name: 'AWS Cloud', icon: Cloud },
    ],
  },
  {
    category: 'Data Engineering & Analytics',
    skills: [
      { name: 'Python', icon: Terminal },
      { name: 'SQL & DuckDB', icon: Database },
      { name: 'SHAP Explainability', icon: Search },
      { name: 'Chroma Vector DB', icon: Database },
      { name: 'Semantic Search', icon: Search },
      { name: 'Feature Engineering', icon: Cpu },
      { name: 'Cosine Similarity', icon: Layers },
      { name: 'TF-IDF', icon: Code2 },
    ],
  },
  {
    category: 'ML / DL & Generative Vision',
    skills: [
      { name: 'PyTorch', icon: Brain },
      { name: 'TensorFlow', icon: Cpu },
      { name: 'Scikit-Learn', icon: Code2 },
      { name: 'LightGBM', icon: Zap },
      { name: 'XGBoost', icon: Zap },
      { name: 'Hugging Face', icon: Sparkles },
      { name: 'Stable Diffusion (Inpainting)', icon: Sparkles },
      { name: 'OpenCV', icon: Search },
    ],
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#f3f6f6] text-[#134143] overflow-x-clip"
    >
      <div className="max-w-[1264px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header (PractiScale Section 2 Style) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <span className="ps-eyebrow text-[#46565b] inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0f8272]" />
            About The Engineer &amp; Value Proposition
          </span>
          <h2 className="ps-section-title text-[#134143]">
            Architecting autonomous systems with{' '}
            <span className="text-[#0d77a9]">production-grade rigor.</span>
          </h2>
          <p className="mt-4 text-[16px] text-[#46565b] leading-[1.6] max-w-2xl mx-auto">
            Three pillars of engineering impact — why recruiters and engineering leads trust my
            production AI pipelines.
          </p>
        </motion.div>

        {/* Part 1: Fanned 3-Card Deck (PractiScale #the-problem Deck) */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-20 sm:mb-28 items-stretch">
          {valuePillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative rounded-[20px] bg-[#134143] text-white p-7 sm:p-8 flex flex-col justify-between border border-[#3d7375] shadow-[0_22px_48px_-22px_rgba(19,65,67,0.38)] transition-transform duration-300 ${pillar.tiltClass}`}
              >
                {/* Top Subtle Teal Gradient Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[20px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(28, 80, 82, 0.55) 0%, rgba(19, 65, 67, 0.96) 62%)',
                  }}
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-9 h-9 rounded-full bg-[#1c5052] border border-[#3d7375] flex items-center justify-center font-mono text-xs text-[#9be3d6]">
                      {pillar.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#1c5052] border border-[#3d7375] flex items-center justify-center text-[#9be3d6]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="ps-eyebrow text-[#9be3d6] mb-2 block">
                    {pillar.subtitle}
                  </span>
                  <h3 className="ps-card-title text-white mb-4">{pillar.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-[#bdd3d3] mb-6 flex-1">
                    {pillar.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#3d7375]/75">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-mono text-[#e9fffa] bg-[#1c5052] border border-[#3d7375] rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Part 2: Narrative Story (White Card) + Verified Credentials (Deep-Teal Panel) */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-20 sm:mb-28">
          {/* Left White Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white border border-[#cfd8da] rounded-[20px] p-7 sm:p-10 flex flex-col justify-between shadow-[0_18px_42px_-26px_rgba(19,65,67,0.18)]"
          >
            <div>
              <span className="ps-eyebrow text-[#46565b] block mb-2">
                Path 01 · Engineering Narrative
              </span>
              <p className="font-sans text-[14px] font-bold text-[#1c5052] mb-5">
                From Experimental Models to Dependable Business Automation
              </p>

              <div className="space-y-4 text-[16px] leading-[1.65] text-[#46565b]">
                <p className="text-[#134143] font-semibold text-[17px] leading-relaxed">
                  I am an{' '}
                  <span className="text-[#0f8272]">AI &amp; Autonomous Systems Engineer</span>{' '}
                  specializing in LLM agent orchestration, enterprise RAG, and production MLOps
                  pipelines that bridge the gap between experimental models and dependable business
                  automation.
                </p>

                <p>
                  At <strong className="text-[#134143]">FlyRank AI</strong>, I queried and processed
                  multi-tenant search performance across a{' '}
                  <strong className="text-[#134143]">
                    ~79M-row distributed warehouse (DuckDB/SQL)
                  </strong>{' '}
                  auditing 92,500+ pages for 40 enterprise clients with zero storage bottlenecks. I
                  deployed ranking baselines achieving{' '}
                  <span className="text-[#0d77a9] font-semibold">0.75 Precision@20</span> on unseen
                  enterprise domains and engineered a zero-leakage temporal evaluation
                  harness—identifying a critical 50-percentage-point memorization trap to safeguard
                  production deployment.
                </p>

                <p>
                  At <strong className="text-[#134143]">10Pearls Pakistan</strong>, I architected a
                  production forecasting system automating manual reporting end-to-end on real-time
                  API feeds. By integrating the{' '}
                  <strong className="text-[#134143]">Hopsworks Feature Store</strong> and{' '}
                  <strong className="text-[#134143]">GitHub Actions CI/CD</strong>, we eliminated
                  manual retraining overhead across{' '}
                  <span className="text-[#0d77a9] font-semibold">
                    60+ consecutive operational days
                  </span>
                  .
                </p>

                <p>
                  At <strong className="text-[#134143]">DAM TECHHUB</strong>, I engineered an
                  AI-powered resume classifier (87% accuracy across 24 job categories on 2,400+
                  documents), pairing{' '}
                  <strong className="text-[#134143]">Groq GPT-OSS-120B</strong> prompt engineering
                  with <strong className="text-[#134143]">Hugging Face S-BERT</strong> semantic
                  embeddings—validating structured data extraction across 6 enterprise ATS platforms
                  with sub-1s inference.
                </p>
              </div>
            </div>

            <blockquote className="mt-6 pt-5 border-t border-[#cfd8da] border-l-4 border-l-[#0f8272] pl-4 text-[#134143] italic text-[15px] leading-relaxed">
              &ldquo;Recruiters and engineering teams don&apos;t just need people who prompt
              LLMs—they need engineers who can orchestrate fault-tolerant multi-agent graphs,
              prevent data leakage, and deliver production systems that stay up 24/7.&rdquo;
            </blockquote>
          </motion.div>

          {/* Right Deep-Teal Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-[#134143] text-white border border-[#3d7375] rounded-[20px] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#20bfa8]/15 blur-3xl"
            />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-2 text-[#9be3d6]">
                <ShieldCheck className="w-4 h-4" />
                <span className="ps-eyebrow text-[#9be3d6]">
                  Verified Background &amp; Education
                </span>
              </div>

              {/* Education */}
              <div className="flex items-start gap-4 pb-6 border-b border-[#3d7375]/80">
                <div className="p-2.5 bg-[#1c5052] border border-[#3d7375] rounded-xl text-[#9be3d6] shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-white leading-tight">
                    BS in Artificial Intelligence
                  </h3>
                  <p className="text-xs font-semibold text-[#9be3d6] mt-1">
                    National University of Modern Languages (NUML)
                  </p>
                  <p className="text-xs font-mono text-[#bdd3d3] mt-0.5">
                    Islamabad, Pakistan • 2022 – 2026
                  </p>
                  <p className="text-xs text-[#bdd3d3] mt-2.5 leading-relaxed">
                    <span className="text-white font-semibold">Final Year Project:</span> AI Virtual
                    Try-On System fine-tuning Stable Diffusion Inpainting with OpenPose &amp; pose
                    estimation (sub-3s inference on T4 GPU).
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div className="flex items-start gap-4 pb-6 border-b border-[#3d7375]/80">
                <div className="p-2.5 bg-[#1c5052] border border-[#3d7375] rounded-xl text-[#9be3d6] shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-3.5">
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      Introduction to Model Context Protocol
                    </h4>
                    <p className="text-xs font-semibold text-[#9be3d6]">
                      Anthropic • Oct 2026
                    </p>
                    <p className="text-xs text-[#bdd3d3] mt-1">
                      MCP server/client architecture &amp; tool integration (ID: t2tgm5emcswi).
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      AI Fluency Framework &amp; Foundations
                    </h4>
                    <p className="text-xs font-semibold text-[#9be3d6]">
                      Anthropic • Oct 2026
                    </p>
                    <p className="text-xs text-[#bdd3d3] mt-1">
                      Human-AI collaboration, delegation &amp; evaluation (ID: jotxycp3znze).
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      LangChain for LLM Application Development
                    </h4>
                    <p className="text-xs font-semibold text-[#9be3d6]">
                      DeepLearning.AI • Andrew Ng
                    </p>
                    <p className="text-xs text-[#bdd3d3] mt-1">
                      Agents, memory, tools, RAG architectures, and evaluation strategies.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      AWS AI Practitioner
                    </h4>
                    <p className="text-xs font-semibold text-[#9be3d6]">
                      Amazon Web Services • Udacity
                    </p>
                    <p className="text-xs text-[#bdd3d3] mt-1">
                      Cloud AI deployment, responsible AI governance, and scalable ML workflows.
                    </p>
                  </div>
                </div>
              </div>

              {/* Enterprise Engagements */}
              <div>
                <span className="ps-eyebrow text-[#bdd3d3] block mb-3">
                  Enterprise Engagements
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'FlyRank AI (ML Intern)',
                    '10Pearls (Data Science Intern)',
                    'DAM TECHHUB (AI/ML Intern)',
                    'Tata Group (GenAI Financial Risk)',
                  ].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-[#1c5052] border border-[#3d7375] rounded-lg text-xs font-medium text-[#e9fffa]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Part 3: Technical Stack & Production Tooling Matrix */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4 pb-5 border-b border-[#cfd8da]"
          >
            <div>
              <span className="ps-eyebrow text-[#46565b] block mb-2">Core Competencies</span>
              <h3 className="ps-section-title text-[#134143]">
                Technical Stack &amp; Production Tooling
              </h3>
            </div>
            <p className="font-mono text-xs text-[#46565b]">
              Directly aligned with CV &amp; verifiable repositories
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skillCategories.map((cat, catIndex) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: catIndex * 0.08 }}
                viewport={{ once: true }}
                className="bg-white border border-[#cfd8da] rounded-[18px] p-5 sm:p-6 flex flex-col hover:border-[#0f8272] transition-colors"
              >
                <h4 className="font-mono text-[11px] font-semibold text-[#0f8272] uppercase tracking-[0.06em] mb-4 pb-3 border-b border-[#cfd8da]">
                  {cat.category}
                </h4>
                <div className="space-y-2 flex-1">
                  {cat.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2.5 px-3 py-2 bg-[#f3f6f6] border border-[#cfd8da]/70 rounded-lg hover:border-[#0f8272] hover:bg-[#e4f4f1]/60 transition-all group"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#46565b] group-hover:text-[#0f8272] transition-colors shrink-0" />
                        <span className="text-xs font-semibold text-[#134143]">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
