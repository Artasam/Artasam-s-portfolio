import { motion } from 'motion/react';
import { ArrowUpRight, Code2, Github } from 'lucide-react';

const projects = [
  {
    title: 'Phishing & DDoS Detection System',
    category: 'Security • AI • Enterprise',
    year: '2024-25',
    description:
      'Real-time AI-powered system that detects phishing emails and DDoS attacks using VirusTotal, rule-based analysis, and LLM-driven pattern recognition.',
    tags: ['LLMs', 'VirusTotal', 'Security', 'FastAPI'],
    github: 'https://github.com/Artasam/Phising_and_DDOS_Detection_System',
    impact: '98.5% Detection Accuracy',
  },
  {
    title: 'Rawalpindi Air Quality Index Prediction',
    category: 'MLOps • IoT • Data Science',
    year: '2023-24',
    description:
      'ML-based AQI prediction system using real-time API data, Hopsworks Feature Store, and automated CI/CD pipelines for model retraining.',
    tags: ['Python', 'Hopsworks', 'CI/CD', 'GitHub Actions'],
    github: 'https://github.com/Artasam/Air_Quality_index',
    impact: 'Real-time Deployment',
  },
  {
    title: 'AI Virtual Try-On System',
    category: 'Computer Vision • Deep Learning',
    year: '2023',
    description:
      'Deep learning-based virtual try-on system using computer vision to digitally overlay outfits on users with realistic garment fitting.',
    tags: ['OpenCV', 'PyTorch', 'React', 'FastAPI'],
    github: 'https://github.com/Artasam/Outfit-Aura',
    impact: 'Final Year Excellence',
  },
  {
    title: 'AI Resume Screening & Matching',
    category: 'NLP • Enterprise • HR Tech',
    year: '2024',
    description:
      'Built ML system to predict resume categories and utilized LangChain-generated embeddings for semantic similarity between resumes and job descriptions.',
    tags: ['LangChain', 'NLP', 'Embeddings', 'Streamlit'],
    github: 'https://github.com/Artasam/Resume_Analyzer',
    impact: 'Automated HR Pipeline',
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-[#f3f6f6] text-[#134143]">
      <div className="max-w-[1264px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-5">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="ps-eyebrow text-[#46565b] block mb-3">Selected Work</span>
            <h2 className="ps-section-title text-[#134143]">
              Engineering solutions that <span className="text-[#0d77a9]">scale.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-[15px] text-[#46565b] max-w-xs sm:text-right leading-relaxed"
          >
            A sample of 10+ projects across AI, MLOps, and scalable web architectures.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="group bg-white border border-[#cfd8da] rounded-[20px] p-7 sm:p-9 flex flex-col hover:border-[#0f8272] hover:shadow-[0_22px_48px_-24px_rgba(19,65,67,0.22)] transition-all"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="ps-eyebrow px-3 py-1 bg-[#f3f6f6] border border-[#cfd8da] rounded-full text-[#46565b]">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-[#46565b]">{project.year}</span>
              </div>

              {/* Title */}
              <h3 className="ps-card-title text-[#134143] group-hover:text-[#0f8272] transition-colors mb-4">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-[16px] leading-[1.6] text-[#46565b] mb-6 flex-1">
                {project.description}
              </p>

              {/* Impact Highlight */}
              <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#e4f4f1] border border-[#9be3d6] text-[#134143] font-mono text-xs font-semibold w-fit">
                <span className="w-2 h-2 rounded-full bg-[#0f8272]" />
                <span>{project.impact}</span>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-semibold text-[#1c5052] bg-[#f3f6f6] border border-[#cfd8da] rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Link */}
              <div className="pt-5 border-t border-[#cfd8da] flex items-center justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#134143] hover:text-[#0d77a9] transition-colors group/link"
                >
                  <Code2 className="w-4 h-4 text-[#0f8272]" />
                  <span>View Source Code</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Explore More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-14 sm:mt-16"
        >
          <a
            href="https://github.com/Artasam"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Explore full portfolio on GitHub (opens in a new tab)"
            className="ps-action"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>Explore Full Portfolio</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
