import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  FileText,
  Sparkles,
  TrendingUp,
  RotateCcw,
  Check,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Leaf,
  Clock,
  Layers,
  Sliders,
  Cpu,
  CheckCircle2,
  Terminal,
  Server,
  Zap,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui-kit';
import { cn } from '@/lib/utils';

export type ObjectiveId = 'support' | 'documents' | 'onboarding' | 'forecast';
export type TeamScaleId = 'startup' | 'growth' | 'enterprise';
export type ResidencyId = 'public' | 'regional' | 'airgapped';
export type TimelineId = 'rapid' | 'standard' | 'enterprise';

interface ObjectiveOption {
  id: ObjectiveId;
  label: string;
  tagline: string;
  category: string;
  impactTag: string;
  icon: React.ElementType;
}

const OBJECTIVES: ObjectiveOption[] = [
  {
    id: 'support',
    label: 'Cut support load',
    tagline: 'Deflect tier-1 tickets with citation-backed small models, semantic caching, and agent assist.',
    category: 'Customer Operations & RAG',
    impactTag: '35–45% deflection',
    icon: MessageSquare,
  },
  {
    id: 'documents',
    label: 'Automate document review',
    tagline: 'Extract, cross-validate, and audit high-volume unstructured docs with local fine-tuned VLMs.',
    category: 'Document Intelligence',
    impactTag: '3–5x reviewer throughput',
    icon: FileText,
  },
  {
    id: 'onboarding',
    label: 'Personalise onboarding',
    tagline: 'Online contextual bandit decisioning that tailors journeys and lifts day-7 account retention.',
    category: 'Growth & Realtime Activation',
    impactTag: '+12–20% activation lift',
    icon: Sparkles,
  },
  {
    id: 'forecast',
    label: 'Forecast demand',
    tagline: 'Hierarchical temporal fusion ensembles and automated champion-challenger retrain gates.',
    category: 'Predictive Operations',
    impactTag: '15–20% waste reduction',
    icon: TrendingUp,
  },
];

interface QualifierOption<T> {
  id: T;
  label: string;
  sub: string;
}

const TEAM_SCALES: QualifierOption<TeamScaleId>[] = [
  {
    id: 'startup',
    label: 'Lean Squad (<20 engineers)',
    sub: 'Focus on rapid time-to-value, low DevOps maintenance, managed primitives.',
  },
  {
    id: 'growth',
    label: 'Growth Scaleup (20–100 engineers)',
    sub: 'Automated CI/CD evaluations, observability gates, and cost-capped routing.',
  },
  {
    id: 'enterprise',
    label: 'Enterprise (100+ engineers)',
    sub: 'Multi-team governance, strict RBAC, SOC 2 / ISO audit logging, zero trust.',
  },
];

const RESIDENCY_OPTIONS: QualifierOption<ResidencyId>[] = [
  {
    id: 'public',
    label: 'Standard Public Cloud',
    sub: 'Multi-region AWS / GCP / Azure with standard tenancy and global availability.',
  },
  {
    id: 'regional',
    label: 'Sovereign Regional (EU / India DPDP)',
    sub: 'Strict in-region execution, zero cross-border data transit, compliant egress.',
  },
  {
    id: 'airgapped',
    label: 'VPC-Isolated / Air-Gapped',
    sub: 'Self-hosted weights, on-prem or private cloud, zero external API dependencies.',
  },
];

const TIMELINE_OPTIONS: QualifierOption<TimelineId>[] = [
  {
    id: 'rapid',
    label: 'Rapid Pilot (4–6 weeks)',
    sub: 'A working thin slice deployed to test real latency, quality, and cost.',
  },
  {
    id: 'standard',
    label: 'Standard Milestone (8–10 weeks)',
    sub: 'Production rollout with evaluation suites, automated fallbacks, and SLOs.',
  },
  {
    id: 'enterprise',
    label: 'Full Rollout (12–16 weeks)',
    sub: 'Multi-cluster high availability, compliance signs-offs, and team training.',
  },
];

interface ArchitectureBlueprint {
  systemCode: string;
  title: string;
  description: string;
  fitPercentage: string;
  cycle: string;
  carbonDelta: string;
  carbonDetail: string;
  impactMetric: string;
  impactLabel: string;
  topology: {
    ingest: string;
    model: string;
    guardrails: string;
    serving: string;
  };
  stack: string[];
}

const getArchitecture = (
  objId: ObjectiveId,
  team: TeamScaleId,
  residency: ResidencyId,
  timeline: TimelineId
): ArchitectureBlueprint => {
  const cycleMap: Record<TimelineId, string> = {
    rapid: '4–6 WEEKS',
    standard: '8–10 WEEKS',
    enterprise: '12–14 WEEKS',
  };

  switch (objId) {
    case 'support':
      return {
        systemCode: 'SYS-RAG-ROUTING-v2.6',
        title: 'Hybrid RAG + Small-First Routing Architecture',
        description:
          'Tiered retrieval system that resolves 89% of queries via locally served small models with confidence-gated escalation, cutting inference costs and latency.',
        fitPercentage: '98.6%',
        cycle: cycleMap[timeline],
        carbonDelta: '−61% gCO₂e/request',
        carbonDetail: 'vs. unoptimized frontier API baseline via semantic cache & quantized 8B model',
        impactMetric: '35–45%',
        impactLabel: 'Tier-1 ticket deflection without quality loss',
        topology: {
          ingest:
            'Continuous sync across policy docs, resolved tickets, and product manuals into vector + lexical indices.',
          model:
            residency === 'airgapped'
              ? 'Locally hosted quantized 8B instruct weights on private vLLM, zero external API calls.'
              : '8B instruct model on vLLM with confidence-gated frontier fallback (~11% of queries escalated).',
          guardrails:
            'Pre-call PII redaction, strict citation verification gate, automated hallucination detector.',
          serving:
            team === 'enterprise'
              ? 'Multi-zone Kubernetes cluster with OpenTelemetry tracing and Redis semantic caching.'
              : 'Containerized vLLM cluster with Redis cache and webhook-driven helpdesk integration.',
        },
        stack: ['pgvector', 'vLLM', 'Llama 3.1 8B', 'FastAPI', 'Redis Cache', 'OpenTelemetry', 'Docker'],
      };

    case 'documents':
      return {
        systemCode: 'SYS-VLM-EXTRACT-v3.1',
        title: 'Event-Driven VLM Extraction & Deterministic Audit Pipeline',
        description:
          'Asynchronous ingestion pipeline pairing compact vision-language models with deterministic rule validation, creating an auditable review console.',
        fitPercentage: '99.1%',
        cycle: cycleMap[timeline],
        carbonDelta: '−44% gCO₂e/doc',
        carbonDetail: 'achieved via batched inference and carbon-aware execution scheduling',
        impactMetric: '3–5x',
        impactLabel: 'Documents processed per reviewer hour',
        topology: {
          ingest:
            'Event-driven queue (Kafka/SQS) with idempotent document hashing and deduplication.',
          model:
            'Fine-tuned 3B Vision-Language Model (VLM) for multimodal extraction without external SaaS dependencies.',
          guardrails:
            'Deterministic schema validation, cross-field arithmetic checks, confidence-tiered routing.',
          serving:
            'Two-click keyboard-first review console with cryptographic custody trail and audit ledger.',
        },
        stack: ['Triton Server', 'Qwen2-VL 3B', 'PostgreSQL', 'FastAPI', 'Apache Kafka', 'Next.js Console'],
      };

    case 'onboarding':
      return {
        systemCode: 'SYS-BANDIT-ACTIVATION-v1.9',
        title: 'Contextual Bandit Decisioning & Edge-Rendered Activation Engine',
        description:
          'Real-time behavioral activation platform leveraging multi-armed contextual bandits to personalize user onboarding journeys per account.',
        fitPercentage: '97.8%',
        cycle: cycleMap[timeline],
        carbonDelta: '−72% gCO₂e/journey',
        carbonDetail: 'through segment-level edge response caching and minimal inference payload',
        impactMetric: '+14–22%',
        impactLabel: 'Lift in day-7 product activation rate',
        topology: {
          ingest:
            'Real-time product analytics event stream combined with firmographics and initial intent signals.',
          model:
            'Online contextual bandit evaluating 6 dynamic variants; lightweight 3B generator for slot-filling.',
          guardrails:
            'Holdout control group always active; sub-50ms latency ceiling strictly enforced at edge.',
          serving:
            'Edge-rendered checklist, dynamic onboarding banners, and automated email nudges.',
        },
        stack: ['Cloudflare Workers', 'Redis Enterprise', 'Lightweight 3B LLM', 'ClickHouse', 'TypeScript'],
      };

    case 'forecast':
    default:
      return {
        systemCode: 'SYS-TEMPORAL-ENSEMBLE-v4.0',
        title: 'Hierarchical Temporal-Fusion & Automated Backtest Ensemble',
        description:
          'High-accuracy demand forecasting engine combining tree-based gradients and temporal transformers with champion-challenger promotion gates.',
        fitPercentage: '98.2%',
        cycle: cycleMap[timeline],
        carbonDelta: '−22% gCO₂e/run',
        carbonDetail: 'via scheduled training jobs restricted to low-carbon regional grid hours',
        impactMetric: '15–20%',
        impactLabel: 'Reduction in stockouts and inventory waste',
        topology: {
          ingest:
            'Historical sales telemetry, calendar anomalies, regional promotions, and weather signals.',
          model:
            'LightGBM + Temporal Fusion Transformer ensemble with hierarchical bottom-up reconciliation.',
          guardrails:
            'Automated champion-challenger promotion gate requiring backtested error reduction to deploy.',
          serving:
            'Scenario planner UI for merchandise planners plus real-time REST API for ERP synchronization.',
        },
        stack: ['PyTorch', 'LightGBM', 'PostgreSQL', 'FastAPI', 'MLflow', 'DVC', 'Grafana'],
      };
  }
};

export const ArchitectDemo: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isGenerating, setIsGenerating] = useState(false);

  // User selections
  const [selectedObjective, setSelectedObjective] = useState<ObjectiveId>('support');
  const [teamScale, setTeamScale] = useState<TeamScaleId>('growth');
  const [residency, setResidency] = useState<ResidencyId>('regional');
  const [timeline, setTimeline] = useState<TimelineId>('standard');

  const currentObj = OBJECTIVES.find((o) => o.id === selectedObjective) ?? OBJECTIVES[0];
  const blueprint = getArchitecture(selectedObjective, teamScale, residency, timeline);

  const handleProceedToStep2 = () => {
    setStep(2);
    window.supercool?.track('architect_step', { step: 2, objective: selectedObjective });
  };

  const handleGenerateArchitecture = () => {
    setIsGenerating(true);
    window.supercool?.track('architect_generate', {
      objective: selectedObjective,
      team: teamScale,
      residency,
      timeline,
    });

    window.setTimeout(() => {
      setIsGenerating(false);
      setStep(3);
    }, 650);
  };

  const handleReset = () => {
    setStep(1);
    setIsGenerating(false);
  };

  const sprintContactUrl = `/contact?service=discovery-sprint&objective=${encodeURIComponent(
    currentObj.label
  )}&team=${encodeURIComponent(teamScale)}&residency=${encodeURIComponent(
    residency
  )}&timeline=${encodeURIComponent(timeline)}`;

  return (
    <section id="architect" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="// AI architecture advisor"
          title={
            <>
              Pick an objective.{' '}
              <span className="grad-text">Receive a candidate architecture.</span>
            </>
          }
          sub="Answer 3 rapid technical qualifiers to generate an indicative architecture blueprint, tech stack recommendations, carbon delta estimate, and Discovery Sprint scope."
        />

        <Reveal className="mt-12">
          <div className="glass overflow-hidden shadow-glass-glow border border-hairline">
            {/* Top Interactive Terminal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3.5 sm:px-6 bg-surface/50">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-mint shadow-[0_0_8px_#00ff9d]" />
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-mint-ink" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
                    BOTIFYX ARCHITECT // MULTI-STEP ADVISOR
                  </span>
                </div>
              </div>

              {/* Progress Steps Indicator */}
              <div className="flex items-center gap-2 sm:gap-4 font-mono text-[10.5px] uppercase tracking-wider">
                <div
                  className={cn(
                    'flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors',
                    step === 1 ? 'bg-mint/15 text-mint-ink font-bold' : 'text-ink-faint'
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                  <span>1. Objective</span>
                </div>
                <span className="text-ink-faint opacity-40">/</span>
                <div
                  className={cn(
                    'flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors',
                    step === 2 ? 'bg-mint/15 text-mint-ink font-bold' : 'text-ink-faint'
                  )}
                >
                  <span className={cn('h-1.5 w-1.5 rounded-full', step >= 2 ? 'bg-mint' : 'bg-ink-faint/40')} />
                  <span>2. Qualifiers</span>
                </div>
                <span className="text-ink-faint opacity-40">/</span>
                <div
                  className={cn(
                    'flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors',
                    step === 3 ? 'bg-mint/15 text-mint-ink font-bold' : 'text-ink-faint'
                  )}
                >
                  <span className={cn('h-1.5 w-1.5 rounded-full', step === 3 ? 'bg-mint' : 'bg-ink-faint/40')} />
                  <span>3. Architecture</span>
                </div>
              </div>
            </div>

            {/* Main Interactive Body */}
            <div className="p-6 sm:p-8 lg:p-10">
              {/* ---------------- STEP 1: SELECT OBJECTIVE ---------------- */}
              {step === 1 && (
                <div className="animate-in fade-in duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-hairline pb-5">
                    <div>
                      <p className="mono-label font-bold text-mint-ink">// STEP 01</p>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink mt-0.5">
                        Select your primary business objective
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-ink-faint">
                      Click to choose an engineering target
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 mt-6">
                    {OBJECTIVES.map((obj) => {
                      const Icon = obj.icon;
                      const isSelected = selectedObjective === obj.id;
                      return (
                        <button
                          key={obj.id}
                          type="button"
                          onClick={() => setSelectedObjective(obj.id)}
                          className={cn(
                            'group relative flex flex-col justify-between p-5 text-left rounded-2xl border transition-all duration-300',
                            isSelected
                              ? 'border-mint bg-mint/8 shadow-[0_0_24px_-8px_rgba(0,255,157,0.4)]'
                              : 'border-hairline bg-surface/60 hover:border-mint/50 hover:bg-surface/80'
                          )}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <div
                                className={cn(
                                  'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
                                  isSelected
                                    ? 'bg-mint text-[#03130d]'
                                    : 'bg-surface border border-hairline text-mint-ink group-hover:border-mint/40'
                                )}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <span
                                className={cn(
                                  'font-mono text-[10.5px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border',
                                  isSelected
                                    ? 'border-mint/60 bg-mint/20 text-mint-ink font-bold'
                                    : 'border-hairline text-ink-faint'
                                )}
                              >
                                {obj.impactTag}
                              </span>
                            </div>

                            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint mb-1">
                              {obj.category}
                            </p>
                            <h4 className="font-heading text-lg font-bold text-ink mb-1.5">
                              {obj.label}
                            </h4>
                            <p className="text-xs sm:text-[13px] leading-relaxed text-ink-muted">
                              {obj.tagline}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-hairline/60 flex items-center justify-between">
                            <span className="font-mono text-[11px] text-ink-faint">
                              {isSelected ? 'Selected' : 'Click to select'}
                            </span>
                            <div
                              className={cn(
                                'h-5 w-5 rounded-full border flex items-center justify-center transition-all',
                                isSelected
                                  ? 'border-mint bg-mint text-[#03130d]'
                                  : 'border-hairline group-hover:border-mint/50'
                              )}
                            >
                              {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      type="button"
                      onClick={handleProceedToStep2}
                      className="btn-mint inline-flex items-center gap-2.5 px-7 py-3 text-[14px] font-semibold"
                    >
                      <span>Continue to Technical Qualifiers</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ---------------- STEP 2: QUALIFIER QUESTIONS ---------------- */}
              {step === 2 && (
                <div className="animate-in fade-in duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-hairline pb-5">
                    <div>
                      <p className="mono-label font-bold text-mint-ink">// STEP 02</p>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink mt-0.5">
                        Define engineering constraints & qualifiers
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-mint-ink flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Target: {currentObj.label}
                    </span>
                  </div>

                  <div className="mt-7 space-y-7">
                    {/* Qualifier 1: Team Size */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Users className="h-4 w-4 text-mint-ink" />
                        <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
                          1. Engineering Team Scale
                        </h4>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {TEAM_SCALES.map((opt) => {
                          const isSelected = teamScale === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setTeamScale(opt.id)}
                              className={cn(
                                'p-4 rounded-xl border text-left transition-all',
                                isSelected
                                  ? 'border-mint bg-mint/10 text-ink shadow-[0_0_16px_-4px_rgba(0,255,157,0.3)]'
                                  : 'border-hairline bg-surface/50 text-ink-muted hover:border-mint/40 hover:text-ink'
                              )}
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="font-mono text-xs font-bold text-ink">
                                  {opt.label}
                                </span>
                                {isSelected && <Check className="h-3.5 w-3.5 text-mint-ink" />}
                              </div>
                              <p className="text-[11.5px] leading-relaxed text-ink-faint">
                                {opt.sub}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Qualifier 2: Data Residency */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <ShieldCheck className="h-4 w-4 text-cyan" />
                        <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
                          2. Data Residency & Compliance Requirement
                        </h4>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {RESIDENCY_OPTIONS.map((opt) => {
                          const isSelected = residency === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setResidency(opt.id)}
                              className={cn(
                                'p-4 rounded-xl border text-left transition-all',
                                isSelected
                                  ? 'border-mint bg-mint/10 text-ink shadow-[0_0_16px_-4px_rgba(0,255,157,0.3)]'
                                  : 'border-hairline bg-surface/50 text-ink-muted hover:border-mint/40 hover:text-ink'
                              )}
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="font-mono text-xs font-bold text-ink">
                                  {opt.label}
                                </span>
                                {isSelected && <Check className="h-3.5 w-3.5 text-mint-ink" />}
                              </div>
                              <p className="text-[11.5px] leading-relaxed text-ink-faint">
                                {opt.sub}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Qualifier 3: Timeline */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Clock className="h-4 w-4 text-amber-400" />
                        <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
                          3. Target Production Timeline
                        </h4>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {TIMELINE_OPTIONS.map((opt) => {
                          const isSelected = timeline === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setTimeline(opt.id)}
                              className={cn(
                                'p-4 rounded-xl border text-left transition-all',
                                isSelected
                                  ? 'border-mint bg-mint/10 text-ink shadow-[0_0_16px_-4px_rgba(0,255,157,0.3)]'
                                  : 'border-hairline bg-surface/50 text-ink-muted hover:border-mint/40 hover:text-ink'
                              )}
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="font-mono text-xs font-bold text-ink">
                                  {opt.label}
                                </span>
                                {isSelected && <Check className="h-3.5 w-3.5 text-mint-ink" />}
                              </div>
                              <p className="text-[11.5px] leading-relaxed text-ink-faint">
                                {opt.sub}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="font-mono text-xs uppercase tracking-wider text-ink-faint hover:text-ink transition-colors flex items-center gap-1.5"
                    >
                      ← Back to Objectives
                    </button>
                    <button
                      type="button"
                      disabled={isGenerating}
                      onClick={handleGenerateArchitecture}
                      className="btn-mint inline-flex items-center gap-2.5 px-7 py-3 text-[14px] font-semibold"
                    >
                      {isGenerating ? (
                        <>
                          <Sparkles className="h-4 w-4 animate-spin text-[#03130d]" />
                          <span>Synthesizing Topology...</span>
                        </>
                      ) : (
                        <>
                          <span>Generate Candidate Architecture</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* ---------------- STEP 3: CANDIDATE ARCHITECTURE CARD ---------------- */}
              {step === 3 && (
                <div className="animate-in fade-in zoom-in-95 duration-400">
                  {/* System Header & Summary */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-hairline pb-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className="font-mono text-[11px] font-bold text-mint-ink tracking-wider bg-mint/15 px-2.5 py-0.5 rounded-full border border-mint/30">
                          {blueprint.systemCode}
                        </span>
                        <span className="font-mono text-[11px] text-ink-faint tracking-wider bg-surface px-2.5 py-0.5 rounded-full border border-hairline">
                          {blueprint.fitPercentage} FIT CONFIDENCE
                        </span>
                        <span className="font-mono text-[11px] text-cyan tracking-wider bg-cyan/10 px-2.5 py-0.5 rounded-full border border-cyan/20">
                          ISO-ALIGNED EVALS
                        </span>
                      </div>
                      <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink">
                        {blueprint.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink-muted max-w-3xl">
                        {blueprint.description}
                      </p>
                    </div>

                    <div className="flex lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="font-mono text-xs uppercase tracking-wider text-ink-faint hover:text-mint-ink flex items-center gap-1.5 transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Reconfigure
                      </button>
                    </div>
                  </div>

                  {/* High-Impact Proof Stats Strip */}
                  <div className="my-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="glass p-4 rounded-xl border border-hairline bg-surface/40">
                      <div className="flex items-center gap-2 text-ink-faint font-mono text-[11px] uppercase tracking-wider mb-1">
                        <Clock className="h-3.5 w-3.5 text-amber-400" />
                        Estimated Cycle
                      </div>
                      <div className="font-heading text-xl sm:text-2xl font-bold text-ink">
                        {blueprint.cycle}
                      </div>
                      <p className="text-[11px] text-ink-faint mt-1">To production rollout</p>
                    </div>

                    <div className="glass p-4 rounded-xl border border-hairline bg-surface/40">
                      <div className="flex items-center gap-2 text-ink-faint font-mono text-[11px] uppercase tracking-wider mb-1">
                        <Leaf className="h-3.5 w-3.5 text-mint-ink" />
                        Carbon Delta
                      </div>
                      <div className="font-heading text-xl sm:text-2xl font-bold text-mint-ink">
                        {blueprint.carbonDelta}
                      </div>
                      <p className="text-[11px] text-ink-faint mt-1 line-clamp-1">
                        {blueprint.carbonDetail}
                      </p>
                    </div>

                    <div className="glass p-4 rounded-xl border border-hairline bg-surface/40">
                      <div className="flex items-center gap-2 text-ink-faint font-mono text-[11px] uppercase tracking-wider mb-1">
                        <Zap className="h-3.5 w-3.5 text-cyan" />
                        Projected Impact
                      </div>
                      <div className="font-heading text-xl sm:text-2xl font-bold text-cyan">
                        {blueprint.impactMetric}
                      </div>
                      <p className="text-[11px] text-ink-faint mt-1 line-clamp-1">
                        {blueprint.impactLabel}
                      </p>
                    </div>
                  </div>

                  {/* Architecture Topology Breakdown */}
                  <div className="rounded-2xl border border-hairline bg-surface/30 p-5 sm:p-6 mb-6">
                    <p className="font-mono text-xs uppercase tracking-widest text-mint-ink font-semibold mb-4 flex items-center gap-2">
                      <Layers className="h-4 w-4" /> Recommended Pipeline Topology
                    </p>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div className="rounded-xl border border-hairline/80 bg-surface/70 p-4">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-cyan block mb-1">
                          01 // Ingestion & Sync
                        </span>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-ink-muted">
                          {blueprint.topology.ingest}
                        </p>
                      </div>

                      <div className="rounded-xl border border-hairline/80 bg-surface/70 p-4">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-mint-ink block mb-1">
                          02 // Model & Routing Strategy
                        </span>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-ink-muted">
                          {blueprint.topology.model}
                        </p>
                      </div>

                      <div className="rounded-xl border border-hairline/80 bg-surface/70 p-4">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                          03 // Guardrails & Compliance
                        </span>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-ink-muted">
                          {blueprint.topology.guardrails}
                        </p>
                      </div>

                      <div className="rounded-xl border border-hairline/80 bg-surface/70 p-4">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-indigo-400 block mb-1">
                          04 // Serving & Observability
                        </span>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-ink-muted">
                          {blueprint.topology.serving}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="mb-8">
                    <p className="font-mono text-xs uppercase tracking-widest text-ink-faint font-semibold mb-3 flex items-center gap-2">
                      <Cpu className="h-4 w-4 text-mint-ink" /> Candidate Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {blueprint.stack.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-xs uppercase tracking-wide px-3.5 py-1.5 rounded-lg border border-hairline bg-surface/80 text-ink font-medium shadow-xs"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Discovery Sprint Scope & Tailored CTA */}
                  <div className="rounded-2xl border border-mint/40 bg-gradient-to-r from-mint/10 via-surface/60 to-cyan/10 p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_12px_40px_-15px_rgba(0,255,157,0.25)]">
                    <div className="max-w-xl">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-mint-ink mb-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-mint" />
                        Discovery Sprint Scope Attached
                      </div>
                      <h4 className="font-heading text-lg sm:text-xl font-bold text-ink">
                        Turn this candidate architecture into a validated production roadmap.
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                        In a 2-week Discovery Sprint, we benchmark this topology with your data, test real latencies, and deliver a fixed-price engineering plan with guaranteed carbon baselines.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
                      <Link
                        to={sprintContactUrl}
                        className="btn-mint inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[14px] font-semibold tracking-tight shadow-md"
                        onClick={() =>
                          window.supercool?.track('cta_click', {
                            location: 'architect_advisor',
                            label: 'book_discovery_sprint',
                            objective: selectedObjective,
                          })
                        }
                      >
                        <span>Book a Discovery Sprint</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Status Bar */}
            <div className="flex flex-wrap items-center justify-between border-t border-hairline px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-faint sm:px-6 bg-surface/30">
              <span>indicative candidate architecture · discovery sprint included</span>
              <span className="text-mint-ink font-semibold">
                {step === 3 ? `ESTIMATED CYCLE: ${blueprint.cycle}` : 'FREE ARCHITECTURE ESTIMATE'}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ArchitectDemo;
