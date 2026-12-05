import { motion } from 'motion/react';

const techs = [
  'Machine Learning',
  'LLM & RAG',
  'Prompt Engineering',
  'Agentic AI',
  'Computer Vision',
  'NLP',
  'MLOps',
  'LangChain',
  'LangGraph',
  'OpenAI API',
  'PyTorch',
  'TensorFlow',
  'Hugging Face',
  'Vector Search',
  'Stable Diffusion',
  'Data Engineering',
  'Next.js',
  'React',
  'Node.js',
];

export function TechMarquee() {
  return (
    <section
      aria-label="Core Technology Stack"
      className="relative py-5 sm:py-7 bg-[#f3f6f6] border-y border-[#cfd8da] overflow-hidden"
    >
      <div className="max-w-[1264px] mx-auto px-5 sm:px-8 mb-3 flex items-center justify-between">
        <span className="ps-eyebrow text-[#46565b]">Core Technology Stack</span>
        <span className="ps-eyebrow text-[#46565b] hidden sm:inline">
          19 Production Frameworks &amp; Tools
        </span>
      </div>

      {/* Edge-masked infinite horizontal marquee */}
      <div
        className="flex whitespace-nowrap overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
        }}
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="flex items-center gap-3 sm:gap-4 pr-3 sm:pr-4 will-change-transform"
        >
          {[...techs, ...techs].map((tech, i) => (
            <div
              key={`${tech}-${i}`}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#cfd8da] shadow-[0_2px_10px_-6px_rgba(19,65,67,0.18)] flex-shrink-0 hover:border-[#0f8272] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#20bfa8] shadow-[0_0_8px_rgba(32,191,168,0.65)]" />
              <span className="text-xs sm:text-[13px] font-semibold text-[#134143] tracking-normal">
                {tech}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
