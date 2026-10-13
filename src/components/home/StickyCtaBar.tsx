import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT } from '@/lib/site';
import { cn } from '@/lib/utils';

export const StickyCtaBar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroCtaEl =
        document.getElementById('hero-cta-group') ||
        document.getElementById('hero-cta-button');

      if (!heroCtaEl) {
        setVisible(false);
        return;
      }

      const heroRect = heroCtaEl.getBoundingClientRect();
      // True once the hero CTA has scrolled above the viewport
      const scrolledPastHero = heroRect.bottom < 0;

      const finalCtaEl = document.getElementById('final-cta');
      let finalCtaVisible = false;
      if (finalCtaEl) {
        const finalRect = finalCtaEl.getBoundingClientRect();
        // Hide when the final CTA section comes into view
        finalCtaVisible = finalRect.top < window.innerHeight && finalRect.bottom > 0;
      }

      setVisible(scrolledPastHero && !finalCtaVisible);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (visible) {
      document.body.classList.add('has-sticky-bar');
    } else {
      document.body.classList.remove('has-sticky-bar');
    }
    return () => {
      document.body.classList.remove('has-sticky-bar');
    };
  }, [visible]);

  return (
    <aside
      aria-label="Persistent conversion bar"
      className={cn(
        'fixed bottom-0 inset-x-0 z-40',
        'border-t border-hairline',
        'bg-[#030708]/92 dark:bg-[#030708]/92 bg-white/95 backdrop-blur-xl',
        'shadow-[0_-8px_32px_rgba(0,0,0,0.45)]',
        'transition-all duration-300 ease-out',
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none'
      )}
    >
      <div className="container-x flex flex-col-reverse sm:flex-row items-center justify-between gap-2.5 sm:gap-4 py-2.5 sm:py-3">
        {/* Secondary text link */}
        <div className="flex items-center gap-2 text-center sm:text-left">
          <Mail className="hidden sm:inline-block h-3.5 w-3.5 text-mint-ink" aria-hidden="true" />
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-xs sm:text-[13px] text-ink-muted hover:text-mint-ink transition-colors underline underline-offset-4 decoration-hairline hover:decoration-mint"
            onClick={() =>
              window.supercool?.track('cta_click', {
                location: 'sticky_bar',
                label: 'email_direct',
              })
            }
          >
            or email us directly — we reply within one business day
          </a>
        </div>

        {/* Primary CTA */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="btn-mint inline-flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-2 text-[13.5px] font-semibold tracking-tight shadow-md transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            aria-label="Start a Project with BotifyX"
            onClick={() =>
              window.supercool?.track('cta_click', {
                location: 'sticky_bar',
                label: 'start_a_project',
              })
            }
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default StickyCtaBar;
