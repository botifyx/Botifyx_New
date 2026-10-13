import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator,
  ArrowUpRight,
  TrendingDown,
  Leaf,
  Clock,
  Sparkles,
  Sliders,
  FileText,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const EngagementCalculator: React.FC = () => {
  const [mode, setMode] = useState<'support' | 'document'>('support');
  const [ticketVolume, setTicketVolume] = useState<number>(15000);
  const [ticketErrorRate, setTicketErrorRate] = useState<number>(18);

  const [docVolume, setDocVolume] = useState<number>(10000);
  const [docErrorRate, setDocErrorRate] = useState<number>(12);

  // Benchmarks stated across the page:
  // 41% ticket deflection | 63% faster processing | 72% lower compute carbon
  const isSupport = mode === 'support';
  const volume = isSupport ? ticketVolume : docVolume;
  const errorRate = isSupport ? ticketErrorRate : docErrorRate;

  // Support calculations
  const deflectedTickets = Math.round(ticketVolume * 0.41);
  const supportHoursSaved = Math.round((ticketVolume * 0.41 * 12) / 60); // 12 mins per ticket
  const supportResolvedErrorRate = (ticketErrorRate * (1 - 0.63)).toFixed(1);
  const supportCarbonSavedKg = Math.round(ticketVolume * 0.042 * 0.72);

  // Document calculations
  const automatedDocs = Math.round(docVolume * 0.63);
  const docHoursSaved = Math.round((docVolume * 0.63 * 18) / 60); // 18 mins per manual review
  const docResolvedErrorRate = (docErrorRate * (1 - 0.41)).toFixed(1);
  const docCarbonSavedKg = Math.round(docVolume * 0.068 * 0.72);

  const sprintContactUrl = `/contact?service=discovery-sprint&subject=${encodeURIComponent(
    isSupport ? 'Support Ticket ROI Model' : 'Document Processing ROI Model'
  )}&volume=${volume}&errorRate=${errorRate}`;

  return (
    <div className="rounded-2xl border border-mint/35 bg-gradient-to-b from-surface/90 via-surface/75 to-surface/90 p-5 sm:p-6 shadow-[0_12px_36px_-12px_rgba(0,255,157,0.18)]">
      {/* Widget Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-hairline pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-mint/15 text-mint-ink border border-mint/30">
            <Calculator className="h-4 w-4" />
          </div>
          <div>
            <h4 className="font-heading text-sm sm:text-base font-bold text-ink">
              Interactive Impact & Carbon Calculator
            </h4>
            <p className="font-mono text-[11px] text-ink-faint">
              Based on verified BotifyX production benchmarks
            </p>
          </div>
        </div>

        {/* Toggle Mode */}
        <div className="flex rounded-xl border border-hairline bg-surface p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('support')}
            className={cn(
              'flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wide transition-all',
              isSupport
                ? 'bg-mint text-[#03130d] shadow-xs'
                : 'text-ink-muted hover:text-ink'
            )}
          >
            <MessageSquare className="h-3 w-3" />
            Support Load
          </button>
          <button
            type="button"
            onClick={() => setMode('document')}
            className={cn(
              'flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wide transition-all',
              !isSupport
                ? 'bg-mint text-[#03130d] shadow-xs'
                : 'text-ink-muted hover:text-ink'
            )}
          >
            <FileText className="h-3 w-3" />
            Document Ops
          </button>
        </div>
      </div>

      {/* Sliders Input Section */}
      <div className="grid gap-5 sm:grid-cols-2 pt-4">
        {/* Input 1: Volume */}
        <div className="rounded-xl border border-hairline/80 bg-surface/50 p-4">
          <div className="flex items-center justify-between mb-2">
            <label className="font-mono text-xs uppercase tracking-wider text-ink-muted font-medium">
              {isSupport ? 'Monthly Ticket Volume' : 'Monthly Document Volume'}
            </label>
            <span className="font-mono text-sm font-bold text-ink">
              {volume.toLocaleString()} {isSupport ? 'tickets' : 'docs'}
            </span>
          </div>

          <input
            type="range"
            min={isSupport ? 2000 : 1000}
            max={isSupport ? 100000 : 50000}
            step={isSupport ? 1000 : 500}
            value={volume}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (isSupport) setTicketVolume(val);
              else setDocVolume(val);
            }}
            className="w-full accent-[#00ff9d] cursor-pointer"
            aria-label={isSupport ? 'Monthly ticket volume slider' : 'Monthly document volume slider'}
          />

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {(isSupport ? [5000, 15000, 35000, 75000] : [2500, 10000, 25000, 50000]).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  if (isSupport) setTicketVolume(preset);
                  else setDocVolume(preset);
                }}
                className={cn(
                  'rounded-md px-2 py-0.5 font-mono text-[10.5px] border transition-colors',
                  volume === preset
                    ? 'border-mint/50 bg-mint/15 text-mint-ink font-semibold'
                    : 'border-hairline text-ink-faint hover:text-ink hover:border-mint/30'
                )}
              >
                {preset.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Input 2: Error Rate */}
        <div className="rounded-xl border border-hairline/80 bg-surface/50 p-4">
          <div className="flex items-center justify-between mb-2">
            <label className="font-mono text-xs uppercase tracking-wider text-ink-muted font-medium">
              {isSupport ? 'Escalation / Baseline Error' : 'Manual Review Exception Rate'}
            </label>
            <span className="font-mono text-sm font-bold text-ink">{errorRate}%</span>
          </div>

          <input
            type="range"
            min={5}
            max={35}
            step={1}
            value={errorRate}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (isSupport) setTicketErrorRate(val);
              else setDocErrorRate(val);
            }}
            className="w-full accent-[#00ff9d] cursor-pointer"
            aria-label="Baseline error rate slider"
          />

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {[8, 14, 20, 28].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  if (isSupport) setTicketErrorRate(preset);
                  else setDocErrorRate(preset);
                }}
                className={cn(
                  'rounded-md px-2 py-0.5 font-mono text-[10.5px] border transition-colors',
                  errorRate === preset
                    ? 'border-mint/50 bg-mint/15 text-mint-ink font-semibold'
                    : 'border-hairline text-ink-faint hover:text-ink hover:border-mint/30'
                )}
              >
                {preset}%
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Benchmark Output Grid (41% deflection, 63% faster processing, 72% compute carbon) */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Output 1: Deflection / Automation */}
        <div className="rounded-xl border border-mint/30 bg-mint/8 p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-mint-ink">
                {isSupport ? '41% Ticket Deflection' : '63% Faster Processing'}
              </span>
              <TrendingDown className="h-3.5 w-3.5 text-mint-ink" />
            </div>
            <div className="font-heading text-xl sm:text-2xl font-extrabold text-ink mt-1.5">
              {isSupport ? `${deflectedTickets.toLocaleString()}/mo` : `${automatedDocs.toLocaleString()}/mo`}
            </div>
          </div>
          <p className="mt-2 text-[11.5px] leading-snug text-ink-faint">
            {isSupport
              ? `~${supportHoursSaved.toLocaleString()} agent hours saved monthly via grounded RAG.`
              : `~${docHoursSaved.toLocaleString()} hours freed up via straight-through VLM extraction.`}
          </p>
        </div>

        {/* Output 2: Error Mitigation & Acceleration */}
        <div className="rounded-xl border border-cyan/30 bg-cyan/8 p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan">
                {isSupport ? '63% Faster Resolution' : '41% Deflected Exceptions'}
              </span>
              <Clock className="h-3.5 w-3.5 text-cyan" />
            </div>
            <div className="font-heading text-xl sm:text-2xl font-extrabold text-ink mt-1.5">
              {isSupport ? `${supportResolvedErrorRate}% error` : `${docResolvedErrorRate}% error`}
            </div>
          </div>
          <p className="mt-2 text-[11.5px] leading-snug text-ink-faint">
            {isSupport
              ? `Down from ${ticketErrorRate}% using deterministic citation guardrails.`
              : `Down from ${docErrorRate}% via automated cross-field arithmetic validation.`}
          </p>
        </div>

        {/* Output 3: Carbon Reduction */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                72% Lower Compute Carbon
              </span>
              <Leaf className="h-3.5 w-3.5 text-emerald-400" />
            </div>
            <div className="font-heading text-xl sm:text-2xl font-extrabold text-mint-ink mt-1.5">
              −72% gCO₂e
            </div>
          </div>
          <p className="mt-2 text-[11.5px] leading-snug text-ink-faint">
            {isSupport
              ? `Avoids ~${supportCarbonSavedKg} kg CO₂e/mo through small-first routing & caching.`
              : `Avoids ~${docCarbonSavedKg} kg CO₂e/mo via batched green-hour inference scheduling.`}
          </p>
        </div>
      </div>

      {/* Discovery Sprint Link CTA */}
      <div className="mt-4 pt-3.5 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="font-mono text-[11.5px] text-ink-muted">
          Need custom telemetry for your stack? We audit your data and endpoints in week one.
        </p>

        <Link
          to={sprintContactUrl}
          className="btn-mint inline-flex items-center gap-2 px-5 py-2 text-[13px] font-semibold tracking-tight shadow-sm shrink-0"
          onClick={() =>
            window.supercool?.track('cta_click', {
              location: 'faq_calculator',
              label: 'see_full_model_discovery_sprint',
              mode,
            })
          }
        >
          <span>See the full model in a Discovery Sprint</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default EngagementCalculator;
