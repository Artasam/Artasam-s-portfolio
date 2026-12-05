import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="site-footer"
      className="relative text-white pt-20 sm:pt-28 pb-8 sm:pb-10 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 38% 58% at 51% 78%, rgba(38, 95, 97, 0.52), transparent 88%), linear-gradient(155deg, #1c5052, #134143 56%, #0b3035)',
      }}
    >
      <div className="max-w-[1264px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12 mb-16 sm:mb-20">
          {/* Left Identity & Tagline */}
          <div className="md:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#bfe9e1] block mb-3">
              Artasam Bin Rashid · Pakistan
            </span>
            <h3 className="font-sans text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] text-white mb-4">
              Built for scale.
            </h3>
            <p className="text-[#bdd3d3] text-[15px] leading-relaxed max-w-md">
              Building the next generation of autonomous intelligence and scalable ML systems.
            </p>

            <div className="flex gap-3 mt-7">
              <a
                href="https://github.com/Artasam"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-[#1c5052] border border-[#3d7375] flex items-center justify-center text-[#bdd3d3] hover:text-white hover:border-[#9be3d6] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/artasam-bin-rashid-46258a315/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-[#1c5052] border border-[#3d7375] flex items-center justify-center text-[#bdd3d3] hover:text-white hover:border-[#9be3d6] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:artasambinrashid@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-xl bg-[#1c5052] border border-[#3d7375] flex items-center justify-center text-[#bdd3d3] hover:text-white hover:border-[#9be3d6] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Center Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#bfe9e1] mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
                { label: 'Credentials', href: '#research' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-white/90 hover:text-[#9be3d6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Apply / Contact Group (PractiScale translucent mint pill) */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#bfe9e1] mb-4">
              Connect
            </h4>

            <a
              href="/Artasam_Bin_Rashid_Resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-4 py-2.5 rounded-[12px] border border-[rgba(191,233,225,0.75)] bg-[rgba(191,233,225,0.1)] text-[#e9fffa] text-sm font-semibold hover:bg-[rgba(191,233,225,0.2)] transition-colors mb-5"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="space-y-1.5 text-sm">
              <a
                href="mailto:artasambinrashid@gmail.com"
                className="block font-semibold text-white hover:text-[#9be3d6] transition-colors break-all"
              >
                artasambinrashid@gmail.com
              </a>
              <p className="text-[#bdd3d3]">Islamabad, Pakistan</p>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="pt-8 border-t border-[#3d7375]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#bfe9e1] block">
                Work Locations
              </span>
              <span className="text-xs text-[#bdd3d3]">
                Islamabad | Rawalpindi | Remote
              </span>
            </div>
            <p className="text-xs text-[#bdd3d3]">
              © {new Date().getFullYear()} Artasam bin Rashid. All rights reserved.
            </p>
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="group inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.06em] text-[#bfe9e1] hover:text-white transition-colors self-start sm:self-auto"
          >
            <span>Back to Top</span>
            <span className="w-8 h-8 rounded-full border border-[#3d7375] bg-[#1c5052]/70 flex items-center justify-center group-hover:border-[#9be3d6] transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
