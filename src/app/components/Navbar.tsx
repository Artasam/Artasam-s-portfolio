import { motion } from 'motion/react';
import { Logo } from './Logo';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#research' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > Math.max(420, window.innerHeight * 0.72));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 sm:px-8 pt-4 sm:pt-6"
    >
      <div className="max-w-[1264px] mx-auto flex items-center justify-between gap-4">
        {/* Left Brand — gains dark #134143 pill backdrop over light sections */}
        <a
          href="#"
          className={`pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-[13px] transition-all duration-300 group ${
            pastHero
              ? 'bg-[#134143]/95 backdrop-blur-md border border-[#3d7375]/70 shadow-[0_10px_28px_-12px_rgba(19,65,67,0.45)]'
              : 'bg-transparent border border-transparent'
          }`}
        >
          <Logo />
          <div className="flex flex-col">
            <span className="font-display font-bold text-white tracking-[-0.03em] leading-none text-sm sm:text-base group-hover:text-[#9be3d6] transition-colors">
              Artasam
            </span>
            <span className="font-mono text-[10px] font-medium text-[#9be3d6] uppercase tracking-[0.08em] mt-1">
              AI · MLOps
            </span>
          </div>
        </a>

        {/* Right Frosted Nav Pill (PractiScale .nav-panel) */}
        <nav
          id="main-navigation"
          aria-label="Primary navigation"
          className="pointer-events-auto hidden lg:flex items-center gap-1 min-h-[58px] p-[5px] rounded-[13px] bg-[#f3f6f6]/95 backdrop-blur-[18px] border border-[#cfd8da]/80 shadow-[inset_0_1px_0_0_#ffffff,0_12px_32px_-16px_rgba(19,65,67,0.28)]"
        >
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-center min-h-[48px] px-[14px] rounded-[9px] font-mono text-[13px] font-normal uppercase tracking-[0.04em] text-[#134143] hover:bg-[#134143]/[0.06] transition-colors"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="ps-action !min-h-[48px] !py-3 !px-4 !gap-2.5 !rounded-[11px] ml-1"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </nav>

        {/* Mobile Pill Toggle */}
        <div className="pointer-events-auto lg:hidden flex items-center gap-2 p-1.5 rounded-[13px] bg-[#f3f6f6]/95 backdrop-blur-[18px] border border-[#cfd8da] shadow-[inset_0_1px_0_0_#ffffff,0_8px_24px_-12px_rgba(19,65,67,0.25)]">
          <a
            href="#contact"
            className="px-3.5 py-2 rounded-[9px] bg-gradient-to-r from-[#0f8272] to-[#0b6b98] text-white font-bold text-xs inline-flex items-center gap-1"
          >
            Hire Me
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 rounded-[9px] text-[#134143] hover:bg-[#134143]/10 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Card */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto lg:hidden mt-3 max-w-[1264px] mx-auto bg-[#f3f6f6]/98 backdrop-blur-xl border border-[#cfd8da] rounded-[16px] p-4 shadow-[0_22px_48px_-20px_rgba(19,65,67,0.28)]"
        >
          <div className="flex flex-col divide-y divide-[#cfd8da]">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between py-3.5 px-2 font-mono text-xs uppercase tracking-[0.06em] text-[#134143] hover:text-[#0f8272] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#46565b]" />
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="ps-action w-full mt-3"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
