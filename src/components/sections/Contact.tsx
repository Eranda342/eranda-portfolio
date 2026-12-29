import { Reveal } from '../ui/Reveal';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, GraduationCap, Briefcase, Download, Phone } from 'lucide-react';
import { Container } from '../ui/Container';
import { socialLinks } from '../../config/navigation';

const socials = [
  { icon: Github, label: 'GitHub', handle: '@Eranda342', href: socialLinks.github },
  { icon: Linkedin, label: 'LinkedIn', handle: 'in/eranda-buddhika342', href: socialLinks.linkedin },
  { icon: Phone, label: 'Phone', handle: '+94 70 314 3229', href: `tel:${socialLinks.phone}` },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-[#D97745]/[0.045] blur-[160px]" />
      </div>

      <Container className="relative max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-center mb-8">
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--border-accent)]">
                <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                <span className="text-xs font-mono text-[var(--text-primary)] tracking-wider">Open to Graduate Opportunities</span>
             </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-center text-[var(--text-primary)]">
            Open to
          </h2>
          <h2 className="font-serif italic text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-center text-gradient-accent mt-2">
            Opportunities.
          </h2>
        </Reveal>
        
        <Reveal delay={0.15}>
          <p className="mt-8 text-lg text-[var(--text-secondary)] text-center max-w-2xl mx-auto leading-relaxed">
            Computer Science graduate seeking graduate and entry-level software development opportunities. Open to collaborations, practical projects, and conversations about software engineering.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="glass p-5 rounded-2xl flex items-start gap-4 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors">
              <div className="w-10 h-10 rounded-full bg-[var(--surface-elevated)] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <div className="flex flex-col">
                 <span className="text-sm font-semibold text-[var(--text-primary)]">Location</span>
                 <span className="text-xs text-[var(--text-secondary)] mt-1">Sri Lanka</span>
              </div>
            </div>
            
            <div className="glass p-5 rounded-2xl flex items-start gap-4 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors">
              <div className="w-10 h-10 rounded-full bg-[var(--surface-elevated)] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <div className="flex flex-col">
                 <span className="text-sm font-semibold text-[var(--text-primary)]">Education</span>
                 <span className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">BSc (Hons) Computer Science<br/>University of Plymouth</span>
              </div>
            </div>

            <div className="glass p-5 rounded-2xl flex items-start gap-4 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors">
              <div className="w-10 h-10 rounded-full bg-[var(--surface-elevated)] flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <div className="flex flex-col">
                 <span className="text-sm font-semibold text-[var(--text-primary)]">Status</span>
                 <span className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">Seeking Graduate /<br/>Entry-Level Roles</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 max-w-2xl mx-auto">
            <a
              href={socialLinks.email}
              className="group relative inline-flex items-center gap-4 px-8 py-4 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--text-inverse)] transition-all duration-300 w-full sm:w-1/2 justify-center"
            >
              <Mail className="h-5 w-5" />
              <span className="font-semibold text-base sm:text-lg">Email Me</span>
              <ArrowUpRight className="h-5 w-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href={socialLinks.resume}
              download
              className="group relative inline-flex items-center gap-4 px-8 py-4 rounded-full bg-transparent border border-[var(--border)] hover:border-[var(--border-accent)] hover:bg-[var(--surface)] transition-all duration-300 w-full sm:w-1/2 justify-center"
            >
              <Download className="h-5 w-5 text-[var(--accent)]" />
              <span className="font-semibold text-base sm:text-lg text-[var(--text-primary)]">Download Resume</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-16 grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a key={s.label} href={s.href} {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="group glass p-5 flex items-center justify-between hover-lift rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all">
                  <div className="flex items-center gap-4">
                    <Icon className="h-5 w-5 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors" />
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">{s.label}</div>
                      <div className="text-xs text-[var(--text-secondary)] font-mono mt-0.5">{s.handle}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-3)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
