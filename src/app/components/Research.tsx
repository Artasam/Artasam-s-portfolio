import { motion } from 'motion/react';
import { Award, ShieldCheck } from 'lucide-react';

const publications = [
  {
    num: '01',
    title: 'Introduction to Model Context Protocol',
    venue: 'Anthropic',
    type: 'MCP Certificate',
    issued: 'Issued Oct 2026',
    credentialId: 't2tgm5emcswi',
    abstract:
      'Completed Anthropic’s official Model Context Protocol certification covering MCP server and client architecture, tool/resource exposure, and standardized context integration for agentic LLM workflows.',
  },
  {
    num: '02',
    title: 'Certificate of Completion: AI Fluency Framework & Foundations',
    venue: 'Anthropic',
    type: 'AI Fluency: Framework & Foundation',
    issued: 'Issued Oct 2026',
    credentialId: 'jotxycp3znze',
    abstract:
      'Completed Anthropic’s AI Fluency Framework & Foundations certification, demonstrating structured mastery of human-AI collaboration, delegation, evaluation, and responsible LLM system design.',
  },
  {
    num: '03',
    title: 'Data Analysis using PartyRock',
    venue: 'AWS / PartyRock',
    type: 'Professional Credential',
    abstract:
      'Mastered end-to-end data analysis workflows and application building using AWS PartyRock, leveraging generative AI to transform raw data into actionable business intelligence.',
  },
  {
    num: '04',
    title: 'AWS AI Practitioner Challenge',
    venue: 'Amazon Web Services',
    type: 'Certification Challenge',
    abstract:
      'Successfully completed the AWS AI Practitioner Challenge, demonstrating proficiency in core AI/ML concepts, AWS AI services, and responsible AI implementation on the AWS cloud.',
  },
  {
    num: '05',
    title: 'LangChain For LLM Applications',
    venue: 'DeepLearning.ai Certification',
    type: 'Professional Certificate',
    abstract:
      'Completed comprehensive certification in building LLM applications using LangChain framework. Covered prompt engineering, vector databases, agents, and production deployment strategies for large language models.',
  },
  {
    num: '06',
    title: 'Computer Operator Certificate',
    venue: 'National Institute of Electronics (NIE)',
    type: 'Professional Certificate',
    abstract:
      'Certified in computer operations and systems management by the National Institute of Electronics, demonstrating proficiency in computer systems, operations, and technical fundamentals.',
  },
];

export function Research() {
  return (
    <section
      id="research"
      className="relative py-24 sm:py-32 bg-[#cfe6de] text-[#134143] overflow-hidden"
    >
      <div className="max-w-[1264px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-5 pb-6 border-b border-[#134143]/15">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="ps-eyebrow text-[#1c5052] block mb-3">
              Credentials &amp; Certifications
            </span>
            <h2 className="ps-section-title text-[#134143]">
              Verified <span className="text-[#0d77a9]">Expertise.</span>
            </h2>
          </motion.div>

          <p className="font-mono text-xs text-[#1c5052] uppercase tracking-[0.06em]">
            06 Industry &amp; Cloud Credentials
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {publications.map((paper, index) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              viewport={{ once: true }}
              className="group relative bg-white/90 backdrop-blur-sm border border-[#134143]/15 rounded-[20px] p-7 sm:p-9 hover:bg-white hover:border-[#0f8272] hover:shadow-[0_22px_48px_-24px_rgba(19,65,67,0.24)] transition-all overflow-hidden flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[#0f8272]">
                      {paper.num}
                    </span>
                    <div className="w-11 h-11 bg-[#f3f6f6] border border-[#cfd8da] rounded-xl flex items-center justify-center text-[#134143] group-hover:text-[#0f8272] group-hover:border-[#0f8272] transition-colors">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="px-3 py-1 text-[11px] font-mono uppercase tracking-[0.05em] text-[#1c5052] bg-[#e4f4f1] border border-[#9be3d6] rounded-md">
                    {paper.venue}
                  </span>
                </div>

                <span className="ps-eyebrow text-[#46565b] block mb-2">{paper.type}</span>

                <h3 className="ps-card-title text-[#134143] group-hover:text-[#0f8272] transition-colors mb-3">
                  {paper.title}
                </h3>

                <p className="text-[15px] text-[#46565b] leading-[1.6]">{paper.abstract}</p>

                {(paper.issued || paper.credentialId) && (
                  <div className="mt-5 pt-4 border-t border-[#cfd8da]/80 flex flex-wrap items-center gap-2.5">
                    {paper.issued && (
                      <span className="px-2.5 py-1 rounded-md bg-[#f3f6f6] border border-[#cfd8da] font-mono text-[11px] text-[#134143]">
                        {paper.issued}
                      </span>
                    )}
                    {paper.credentialId && (
                      <span className="px-2.5 py-1 rounded-md bg-[#f3f6f6] border border-[#cfd8da] font-mono text-[11px] text-[#46565b]">
                        Credential ID: {paper.credentialId}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity pointer-events-none"
              >
                <ShieldCheck className="w-32 h-32 text-[#134143]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
