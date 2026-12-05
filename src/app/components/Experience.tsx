import { motion } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2, Laptop, Sparkles } from 'lucide-react';
import { useState } from 'react';

const experiences = [
  {
    id: '01',
    shortName: 'FlyRank AI',
    company: 'FlyRank AI',
    role: 'Machine Learning Intern',
    period: 'Jul 2026 – Sep 2026',
    achievements: [
      'Processed multi-tenant search performance data from ~79M-row distributed warehouse (DuckDB/SQL), auditing 92,548 pages across 40 enterprise clients with zero storage bottlenecks.',
      'Engineered domain-informed ranking baseline (striking-distance weights, non-linear CTR shields) achieving 0.64 Precision@50 (1.73x lift) and 0.75 Precision@20 on unseen enterprise domains.',
      'Discovered and proved a 50-percentage-point memorization trap (Random Split P@20: 0.90 vs. Grouped Split: 0.40), preventing production deployment of an overfitted LightGBM model.',
      'Architected a zero-leakage temporal evaluation harness (15-day historical feature window vs. 16-day future label window, 0-day overlap) verified against 7 internal decision flags.',
      'Shipped an automated content-action playbook with interpretable reason codes and a 5-step human-in-the-loop review framework for high-ROI search queries.',
    ],
  },
  {
    id: '02',
    shortName: '10Pearls',
    company: '10Pearls Pakistan',
    role: 'Data Science Intern',
    period: 'Dec 2025 – Feb 2026',
    achievements: [
      'Architected a production forecasting system automating manual reporting end-to-end on real-time API feeds; XGBoost model achieved RMSE 0.66, R² 0.99, outperforming Random Forest by 20%.',
      'Integrated Hopsworks Feature Store for feature versioning and model registry; GitHub Actions CI/CD eliminated manual retraining overhead across 60+ consecutive operational days.',
      'Engineered time-based, rolling-statistics, and lag features across a fully serverless data-processing stack with hourly ingestion and daily automated retraining pipelines.',
      'Implemented SHAP explainability visualizations and real-time hazard alerts for environmental sensor monitoring.',
    ],
  },
  {
    id: '03',
    shortName: 'DAM TECHHUB',
    company: 'DAM TECHHUB',
    role: 'AI/ML Intern',
    period: 'July 2025 – Sept 2025',
    achievements: [
      'Built an AI-powered Resume Analyser for automated text extraction & classification: Logistic Regression + TF-IDF classifier achieving 87% accuracy across 24 job categories on 2,400 documents (sub-1s inference).',
      'Applied prompt engineering with Groq GPT-OSS-120B to build an AI bullet-polish rewriter, and integrated Hugging Face S-BERT for semantic similarity matching (23% precision improvement over keyword-only extraction).',
      'Extended platform with ATS-simulation compatibility across 6 systems (Taleo, Workday, Greenhouse, iCIMS, Lever, Generic), validating structured-data extraction accuracy.',
      'Automated candidate screening workflows, cutting manual document evaluation time and providing match-scored candidate breakdowns.',
    ],
  },
];

const virtualExperiences = [
  {
    id: '04',
    shortName: 'Tata Group',
    company: 'Tata Group (via Forage)',
    role: 'GenAI Analytics Job Simulation',
    badge: 'Virtual Simulation',
    period: 'July 2025 – April 2026',
    achievements: [
      'Executed end-to-end data analytics workflows using Generative AI for financial risk assessment and delinquency prediction.',
      'Conducted exploratory data analysis (EDA) and built ML risk profiling models for customer segmentation to optimize collections decision-making.',
      'Designed an AI-powered collections strategy framework and automated reporting to improve recovery rates and operational efficiency.',
    ],
  },
];

const dialStations = [
  { id: '01', label: 'FlyRank AI', role: 'Machine Learning Intern', period: 'Jul – Sep 2026' },
  { id: '02', label: '10Pearls', role: 'Data Science Intern', period: 'Dec 2025 – Feb 2026' },
  { id: '03', label: 'DAM TECHHUB', role: 'AI/ML Intern', period: 'Jul – Sep 2025' },
  { id: '04', label: 'Tata Group', role: 'GenAI Job Simulation', period: '2025 – 2026' },
];

export function Experience() {
  const [activeStation, setActiveStation] = useState('01');
  const currentDial = dialStations.find((s) => s.id === activeStation) ?? dialStations[0];

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 bg-[#134143] text-[#f3f6f6] overflow-hidden"
    >
      {/* PractiScale Concentric Radar Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-44 -translate-x-1/2 w-[780px] h-[780px] rounded-full border border-[#3d7375]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-64 -translate-x-1/2 w-[520px] h-[520px] rounded-full border border-[#3d7375]/30"
      />

      <div className="max-w-[1264px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="ps-eyebrow text-[#bdd3d3] block mb-3">Professional History</span>
          <h2 className="ps-section-title text-white">
            Impact Driven <span className="text-[#9be3d6]">Experience.</span>
          </h2>
          <p className="mt-4 text-[16px] text-[#bdd3d3] leading-[1.6]">
            Select any career milestone on the dial or review every verified engineering role
            below.
          </p>
        </motion.div>

        {/* PractiScale Interactive Central Dial */}
        <div className="max-w-xl mx-auto mb-16 sm:mb-20">
          <div className="relative rounded-full aspect-square max-w-[320px] sm:max-w-[360px] mx-auto border border-[#3d7375] bg-[#1c5052]/40 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center shadow-[0_0_80px_-20px_rgba(155,227,214,0.22)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full border border-[#3d7375]/60"
            />
            <span className="ps-eyebrow text-[#9be3d6] mb-2">Career Timeline</span>
            <div className="font-mono text-sm text-[#f5b041] mb-1">{currentDial.id}</div>
            <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white tracking-[-0.03em]">
              {currentDial.label}
            </h3>
            <p className="text-sm font-semibold text-[#9be3d6] mt-1">{currentDial.role}</p>
            <p className="font-mono text-xs text-[#bdd3d3] mt-2">{currentDial.period}</p>

            {/* 4 Interactive Station Buttons */}
            <div className="mt-6 flex items-center gap-2.5 relative z-10">
              {dialStations.map((station) => {
                const isActive = station.id === activeStation;
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setActiveStation(station.id)}
                    aria-label={`Select ${station.label}`}
                    className={`w-[44px] h-[44px] rounded-full font-mono text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#9be3d6] text-[#134143] shadow-[0_0_20px_rgba(155,227,214,0.45)]'
                        : 'bg-[#134143] border border-[#3d7375] text-[#bdd3d3] hover:border-[#9be3d6] hover:text-white'
                    }`}
                  >
                    {station.id}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => {
            const isHighlighted = exp.id === activeStation;
            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
                onMouseEnter={() => setActiveStation(exp.id)}
                className={`group rounded-[20px] p-6 sm:p-8 lg:p-10 border transition-all ${
                  isHighlighted
                    ? 'bg-[#1c5052]/90 border-[#9be3d6]/80 shadow-[0_20px_48px_-24px_rgba(0,0,0,0.45)]'
                    : 'bg-[#1c5052]/55 border-[#3d7375] hover:border-[#9be3d6]/60'
                }`}
              >
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                  {/* Left - Company Info */}
                  <div className="lg:w-1/3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#134143] border border-[#3d7375] rounded-xl flex items-center justify-center text-[#9be3d6] shrink-0">
                            <Briefcase className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-[#9be3d6] transition-colors">
                              {exp.company}
                            </h3>
                            <p className="text-[#9be3d6] font-semibold text-xs tracking-wider uppercase mt-0.5">
                              {exp.role}
                            </p>
                          </div>
                        </div>

                        <span className="font-mono text-xl font-bold text-[#9be3d6]/60 lg:hidden">
                          {exp.id}
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#134143] border border-[#3d7375] text-[#bdd3d3] font-mono text-xs">
                        <Calendar className="w-3.5 h-3.5 text-[#f5b041]" />
                        {exp.period}
                      </div>
                    </div>

                    <div className="hidden lg:block pt-8">
                      <span className="text-5xl font-bold font-mono text-[#9be3d6]/25 group-hover:text-[#9be3d6]/60 transition-colors select-none">
                        {exp.id}
                      </span>
                    </div>
                  </div>

                  {/* Right - Achievements */}
                  <div className="lg:w-2/3">
                    <ul className="space-y-3.5">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3 text-[#bdd3d3]">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#20bfa8] flex-shrink-0 mt-1" />
                          <span className="text-[15px] sm:text-[16px] leading-[1.6] text-[#f3f6f6]">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Virtual Work Experience Subsection */}
        <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-[#3d7375]">
          <div className="mb-8 sm:mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1c5052] border border-[#3d7375] rounded-full ps-eyebrow text-[#9be3d6] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Virtual Experience Program
            </span>
            <h3 className="ps-section-title text-white">
              Virtual Industry <span className="text-[#9be3d6]">Simulations.</span>
            </h3>
            <p className="text-[#bdd3d3] text-[15px] sm:text-[16px] mt-2 max-w-xl">
              Practical job simulations completing enterprise engineering and analytics scenarios.
            </p>
          </div>

          <div className="space-y-8">
            {virtualExperiences.map((exp, index) => {
              const isHighlighted = exp.id === activeStation;
              return (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  onMouseEnter={() => setActiveStation(exp.id)}
                  className={`group rounded-[20px] p-6 sm:p-8 lg:p-10 border transition-all ${
                    isHighlighted
                      ? 'bg-[#1c5052]/90 border-[#9be3d6]/80'
                      : 'bg-[#1c5052]/55 border-[#3d7375] hover:border-[#9be3d6]/60'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    <div className="lg:w-1/3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-[#134143] border border-[#3d7375] rounded-xl flex items-center justify-center text-[#9be3d6] shrink-0">
                              <Laptop className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-[#9be3d6] transition-colors">
                                {exp.company}
                              </h4>
                              <p className="text-[#9be3d6] font-semibold text-xs tracking-wider uppercase mt-0.5">
                                {exp.role}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#134143] border border-[#3d7375] text-[#bdd3d3] font-mono text-xs">
                          <Calendar className="w-3.5 h-3.5 text-[#f5b041]" />
                          {exp.period}
                        </div>
                      </div>

                      <div className="pt-6">
                        <span className="px-3.5 py-1.5 bg-[#134143] border border-[#3d7375] text-xs font-mono text-[#9be3d6] rounded-xl inline-flex items-center gap-2">
                          <Laptop className="w-3.5 h-3.5" />
                          {exp.badge}
                        </span>
                      </div>
                    </div>

                    <div className="lg:w-2/3">
                      <ul className="space-y-3.5">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-3 text-[#bdd3d3]">
                            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#20bfa8] flex-shrink-0 mt-1" />
                            <span className="text-[15px] sm:text-[16px] leading-[1.6] text-[#f3f6f6]">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
