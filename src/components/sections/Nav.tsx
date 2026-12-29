import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navigation, socialLinks } from '../../config/navigation';

export function Nav() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.header
        role="banner"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl"
      >
        <div className={`relative flex items-center justify-between px-5 sm:px-7 py-3 rounded-full glass-nav ${isScrolled ? 'scrolled' : ''}`}>
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center h-8 w-8 rounded-full border border-[var(--border-accent)] group-hover:border-[var(--accent)] transition-colors bg-[var(--surface)]">
              <span className="font-mono text-xs font-bold tracking-tight text-[var(--accent)]">EB</span>
            </div>
          </a>

          <nav role="navigation" aria-label="Main navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
            {navigation.map((l) => (
              <a key={l.href} href={l.href} className="relative group text-[#B8AFA4] hover:text-[var(--text-primary)] transition-colors py-1">
                {l.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[var(--accent)] transition-all duration-300 group-hover:w-full opacity-70 group-hover:opacity-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={socialLinks.resume}
              download
              className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border)] rounded-full transition-all duration-300 hover:-translate-y-[1px] hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
            >
              Resume
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="md:hidden p-2.5 rounded-full hover:bg-[var(--surface-elevated)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-[var(--background)]/92 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative pt-28 px-8 flex flex-col gap-1"
            >
              {navigation.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-4xl py-3 border-b border-[var(--line)] text-[var(--ink-0)]"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="flex flex-wrap items-center gap-3 mt-8">
                <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-3 rounded-full glass"><Github className="h-5 w-5" /></a>
                <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-3 rounded-full glass"><Linkedin className="h-5 w-5" /></a>
                <a href={socialLinks.resume} download onClick={() => setOpen(false)} className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass text-sm font-medium">
                  Resume
                </a>
                <a href={socialLinks.email} onClick={() => setOpen(false)} className="ml-auto inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--text-inverse)] text-sm font-medium transition-colors">
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
