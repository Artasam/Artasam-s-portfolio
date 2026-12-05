import { motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail, MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';

const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
const publicAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    if (!projectId || !publicAnonKey) {
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-1fed1eb5/contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 text-[#134143] rounded-t-[28px] overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 63% 42% at 50% 18%, #e4f4f1 0%, transparent 100%), #f3f6f6',
      }}
    >
      {/* PractiScale Sweeping Teal-to-Blue Arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        fill="none"
        className="pointer-events-none mx-auto mb-10 w-full max-w-4xl opacity-60"
      >
        <defs>
          <linearGradient id="ps-contact-arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0f8272" stopOpacity="0" />
            <stop offset="50%" stopColor="#0f8272" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0b6b98" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 40 105 Q 600 10 1160 105"
          stroke="url(#ps-contact-arc)"
          strokeWidth="2"
        />
      </svg>

      <div className="max-w-[1264px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Centered Header (PractiScale #apply style) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <span className="ps-eyebrow text-[#46565b] block mb-3">Contact</span>
          <h2 className="font-display font-semibold text-[36px] sm:text-[50px] lg:text-[58px] leading-[1.12] tracking-[-0.045em] text-[#134143]">
            Let&apos;s build something{' '}
            <span className="relative inline-block">
              extraordinary.
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-1 h-2.5 bg-[#9be3d6]/85 -z-10 rounded-full"
              />
            </span>
          </h2>
          <p className="mt-5 text-[17px] sm:text-[19px] text-[#46565b] leading-[1.6] max-w-2xl mx-auto">
            Whether you have a specific project in mind or just want to explore how AI can
            transform your business, I&apos;m here to help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left - Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="flex items-center gap-4 p-5 sm:p-6 bg-white border border-[#cfd8da] rounded-[20px] hover:border-[#0f8272] transition-colors">
              <div className="w-12 h-12 bg-[#e4f4f1] border border-[#9be3d6] rounded-xl flex items-center justify-center text-[#0f8272] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="ps-eyebrow text-[#46565b] mb-1">Email Me</p>
                <a
                  href="mailto:artasambinrashid@gmail.com"
                  className="text-base sm:text-lg font-bold text-[#134143] hover:text-[#0d77a9] transition-colors break-all"
                >
                  artasambinrashid@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5 sm:p-6 bg-white border border-[#cfd8da] rounded-[20px] hover:border-[#0f8272] transition-colors">
              <div className="w-12 h-12 bg-[#e4f4f1] border border-[#9be3d6] rounded-xl flex items-center justify-center text-[#0f8272] shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="ps-eyebrow text-[#46565b] mb-2">Social</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.linkedin.com/in/artasam-bin-rashid-46258a315/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f3f6f6] border border-[#cfd8da] text-xs font-bold text-[#134143] hover:border-[#0f8272] hover:text-[#0f8272] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://github.com/Artasam"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f3f6f6] border border-[#cfd8da] text-xs font-bold text-[#134143] hover:border-[#0f8272] hover:text-[#0f8272] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-auto p-7 sm:p-8 bg-[#134143] text-white border border-[#3d7375] rounded-[20px] relative overflow-hidden">
              <div className="relative z-10">
                <span className="ps-eyebrow text-[#9be3d6] block mb-2">Availability</span>
                <h3 className="font-display font-semibold text-2xl text-white mb-2">
                  Ready for deployment?
                </h3>
                <p className="text-sm sm:text-base text-[#bdd3d3] leading-relaxed">
                  Currently accepting high-impact AI/ML opportunities.
                </p>
              </div>
              <div className="absolute -bottom-3 -right-3 opacity-10 pointer-events-none">
                <Send className="w-24 h-24 text-[#9be3d6]" />
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white border border-[#cfd8da] rounded-[20px] p-6 sm:p-10 shadow-[0_22px_48px_-20px_rgba(20,40,42,0.14)]"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="ps-eyebrow text-[#46565b] block">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#f3f6f6] border border-[#cfd8da] rounded-[12px] px-4 py-3.5 text-[#134143] text-base focus:outline-none focus:border-[#0f8272] focus:bg-white transition-colors placeholder:text-[#6f8287]"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label className="ps-eyebrow text-[#46565b] block">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#f3f6f6] border border-[#cfd8da] rounded-[12px] px-4 py-3.5 text-[#134143] text-base focus:outline-none focus:border-[#0f8272] focus:bg-white transition-colors placeholder:text-[#6f8287]"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="ps-eyebrow text-[#46565b] block">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#f3f6f6] border border-[#cfd8da] rounded-[12px] px-4 py-3.5 text-[#134143] text-base focus:outline-none focus:border-[#0f8272] focus:bg-white transition-colors placeholder:text-[#6f8287] resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="ps-action w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? 'Sending...' : 'Initialize Contact'}</span>
                <Send className="w-4 h-4" />
              </button>

              {submitStatus === 'success' && (
                <p className="text-[#0f8272] text-center font-mono text-xs sm:text-sm uppercase tracking-widest">
                  ✓ Transmission Received Successfully
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="text-rose-600 text-center font-mono text-xs sm:text-sm uppercase tracking-widest">
                  ✗ System Error: Please try again
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
