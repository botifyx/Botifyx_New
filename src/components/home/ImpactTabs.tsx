import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BadgeCheck,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Truck,
  Quote,
  Layers,
  Sparkles,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import { Counter, GlowCard, Reveal, SectionHeading, Aurora } from '@/components/ui-kit';
import { IMPACT_SECTORS, CASES } from '@/lib/site';
import { cn } from '@/lib/utils';

/** Presentational icon per sector. */
const SECTOR_ICONS: Record<string, LucideIcon> = {
  'financial-services': Landmark,
  logistics: Truck,
  retail: ShoppingBag,
  healthcare: HeartPulse,
};

interface SectorQuote {
  quote: string;
  name: string;
  role: string;
  company: string;
}

const SECTOR_QUOTES: Record<string, SectorQuote> = {
  'financial-services': {
    quote:
      'BotifyX shipped a working copilot into production in nine weeks — with an eval suite that told us, in numbers, when it was safe to widen the rollout. That rigour is rare.',
    name: 'Aditya Raghavan',
    role: 'VP Engineering',
    company: 'Tier-1 Digital Lending Platform',
  },
  logistics: {
    quote:
      'They cut our inference bill by more than half and handed us a carbon dashboard our sustainability team now quotes in board packs. Two problems, one engagement.',
    name: 'Meera Iyer',
    role: 'Chief Technology Officer',
    company: 'Cross-Border Logistics Network',
  },
  retail: {
    quote:
      'The architecture review alone was worth the engagement. They found three failure modes our own team had normalised, then fixed them without a rewrite.',
    name: 'Daniel Okoye',
    role: 'Head of Platform',
    company: 'Omnichannel Speciality Retailer',
  },
  healthcare: {
    quote:
      'Having core guidance run on-device in basement clinics without network was non-negotiable for our clinical staff. BotifyX delivered signed audit ledger integrity with sub-second response times.',
    name: 'Dr. Sunita Rao',
    role: 'Director of Clinical Systems',
    company: 'Multi-City Diagnostics Chain',
  },
};

/**
 * Consolidated Sector Evidence Moment:
 * Combines outcome metrics, inline executive quotes, connected case studies,
 * and technical proof into a unified interactive filter experience.
 */
export const ImpactTabs: React.FC = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sector = IMPACT_SECTORS[active];
  const quote = SECTOR_QUOTES[sector.id] ?? SECTOR_QUOTES['financial-services'];
  const caseStudy = CASES.find((c) => c.slug === sector.caseSlug);

  const select = (index: number) => {
    const next = (index + IMPACT_SECTORS.length) % IMPACT_SECTORS.length;
    setActive(next);
    window.supercool?.track('impact_tab_select', { sector: IMPACT_SECTORS[next].id });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index + 1;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index - 1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = IMPACT_SECTORS.length - 1;
    if (next === null) return;
    e.preventDefault();
    const target = (next + IMPACT_SECTORS.length) % IMPACT_SECTORS.length;
    select(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <section id="impact" className="relative border-t border-hairline py-20 sm:py-28">
      <Aurora className="-z-10" />
      <div className="container-x">
        <SectionHeading
          eyebrow="// impact by sector"
          title={
            <>
              The same standard,
              <br className="hidden sm:block" /> four very different{' '}
              <span className="grad-text">industries</span>.
            </>
          }
          sub="Verified production benchmarks, client validation, and reference architectures consolidated by industry."
        />

        {/* Interactive Filter Strip */}
        <Reveal delay={80} className="mt-10">
          <div
            role="tablist"
            aria-label="Filter evidence by industry"
            className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none"
          >
            {IMPACT_SECTORS.map((s, i) => {
              const Icon = SECTOR_ICONS[s.id] ?? BadgeCheck;
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`impact-tab-${s.id}`}
                  aria-selected={isActive}
                  aria-controls={`impact-panel-${s.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    'group relative inline-flex shrink-0 items-center gap-2.5 rounded-full border px-4 sm:px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint',
                    isActive
                      ? 'border-mint text-ink font-bold shadow-[0_0_24px_-8px_rgba(0,255,157,0.7)]'
                      : 'border-hairline bg-surface/50 text-ink-muted hover:border-mint/40 hover:text-ink'
                  )}
                  style={
                    isActive
                      ? {
                          borderColor: 'rgba(0,255,157,0.6)',
                          background: 'rgba(0,255,157,0.12)',
                        }
                      : undefined
                  }
                >
                  <Icon
                    className={cn(
                      'h-3.5 w-3.5 transition-colors',
                      isActive ? 'text-mint-ink' : 'text-ink-faint group-hover:text-mint-ink'
                    )}
                    aria-hidden="true"
                  />
                  <span>{s.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_6px_#00ff9d]" />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Consolidated Evidence Panel — remounts on tab change to re-trigger Counter and animations */}
        <div
          key={sector.id}
          role="tabpanel"
          id={`impact-panel-${sector.id}`}
          aria-labelledby={`impact-tab-${sector.id}`}
          className="mt-8 animate-in fade-in duration-400"
        >
          {/* Sector Scope & Headline */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-mint-ink uppercase tracking-wider mb-1">
                <Sparkles className="h-3.5 w-3.5" />
                {sector.scope}
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold leading-snug text-ink">
                {sector.headline}
              </h3>
            </div>

            <Link
              to={`/work/${sector.caseSlug}`}
              onClick={() =>
                window.supercool?.track('cta_click', {
                  location: 'impact_sector_evidence',
                  label: sector.caseSlug,
                })
              }
              className="inline-flex shrink-0 items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.16em] text-mint-ink transition-transform hover:translate-x-1"
            >
              <span>{sector.caseLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Row 1: Live Animated Metric Cards */}
          <dl className="mt-7 grid gap-4 sm:grid-cols-3">
            {sector.metrics.map((m, i) => (
              <GlowCard key={m.label} className="h-full p-5 sm:p-6 bg-surface/70">
                <dd className="font-mono text-[34px] font-extrabold leading-none grad-text sm:text-[42px]">
                  <Counter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.decimals}
                  />
                </dd>
                <dt className="mono-label mt-3 block font-semibold leading-relaxed text-ink">
                  {m.label}
                </dt>
                <p className="mt-2 border-t border-hairline pt-2.5 text-[12.5px] leading-relaxed text-ink-muted">
                  {m.note}
                </p>
              </GlowCard>
            ))}
          </dl>

          {/* Row 2: Consolidated Proof — Testimonial Quote + Case Study Deep Dive */}
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {/* Inline Matching Testimonial Quote */}
            <div className="glass flex flex-col justify-between p-6 sm:p-7 border border-mint/25 bg-gradient-to-br from-mint/5 via-surface/80 to-surface/90 rounded-2xl shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-hairline/80 pb-3 mb-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-mint-ink font-semibold flex items-center gap-1.5">
                    <Quote className="h-3.5 w-3.5 text-mint-ink shrink-0" aria-hidden="true" />
                    Verified Leadership Validation
                  </span>
                  <span className="hud-badge text-[9.5px]">
                    <CheckCircle2 className="h-2.5 w-2.5 text-mint-ink mr-1" /> Verified Outcome
                  </span>
                </div>

                <blockquote className="text-[15px] sm:text-[16.5px] leading-relaxed text-ink font-normal italic">
                  “{quote.quote}”
                </blockquote>
              </div>

              <div className="mt-5 pt-4 border-t border-hairline/80 flex items-center justify-between">
                <div>
                  <div className="font-heading font-bold text-ink text-sm sm:text-base">
                    {quote.name}
                  </div>
                  <div className="font-mono text-[11px] text-ink-faint">
                    {quote.role} · <span className="text-mint-ink">{quote.company}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Connected Case Study Card */}
            {caseStudy && (
              <div className="glass flex flex-col justify-between p-6 sm:p-7 border border-hairline bg-surface/80 rounded-2xl">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-hairline/80 pb-3 mb-4">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-cyan font-semibold flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-cyan shrink-0" aria-hidden="true" />
                      Production Architecture
                    </span>
                    <span className="font-mono text-[10px] uppercase text-ink-faint">
                      {caseStudy.client}
                    </span>
                  </div>

                  <h4 className="font-heading text-base sm:text-lg font-bold text-ink mb-2">
                    {caseStudy.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-ink-muted line-clamp-2 mb-4">
                    {caseStudy.challenge}
                  </p>

                  {/* Stack pills */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {caseStudy.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10.5px] uppercase tracking-wide px-2.5 py-0.5 rounded-md border border-hairline bg-surface/60 text-ink-faint"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-hairline/80 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-ink-faint">
                    Instrumented in live production
                  </span>
                  <Link
                    to={`/work/${caseStudy.slug}`}
                    className="btn-mint inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
                    onClick={() =>
                      window.supercool?.track('cta_click', {
                        location: 'impact_case_study_card',
                        label: caseStudy.slug,
                      })
                    }
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Row 3: Technical Proof Points */}
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {sector.proof.map((p) => (
              <li key={p.title}>
                <GlowCard className="h-full p-5 bg-surface/50">
                  <div className="flex gap-3.5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline"
                      style={{ background: 'rgba(0,255,157,0.08)' }}
                    >
                      <BadgeCheck className="h-5 w-5 text-mint-ink" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-heading text-[15.5px] font-bold leading-snug text-ink">
                        {p.title}
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </GlowCard>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ImpactTabs;
