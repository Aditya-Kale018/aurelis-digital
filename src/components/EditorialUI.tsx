import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUp, ArrowRight, ChevronDown, ChevronRight, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { AppLink } from './AppLink';
import { LazyThreeLogo } from './LazyThreeLogo';
import { brand } from '../lib/site';

/**
 * Top hairline scroll-progress indicator.
 */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      data-scroll-progress=""
      aria-hidden="true"
      className="no-print fixed inset-x-0 top-0 z-50 h-[2px] bg-[#040C24]/[0.08]"
    >
      <div
        className="h-full origin-left bg-purple transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/**
 * Accessible Back-to-Top control shown after scrolling down.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      data-back-to-top=""
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="no-print fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#040C24]/25 bg-[#FAF9F6] text-[#040C24] shadow-[0_1px_3px_rgba(4,12,36,0.08)] transition-colors hover:border-purple hover:bg-purple hover:text-white"
    >
      <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
    </button>
  );
}

/**
 * Editorial Breadcrumbs for detail & nested pages.
 */
export function Breadcrumbs({
  items,
  inverse = false,
}: {
  items: Array<{ label: string; href?: string }>;
  inverse?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 ${inverse ? 'text-[#B8C0D4]' : 'text-[#4A5162]'}`}
                  strokeWidth={1.5}
                />
              )}
              {item.href && !isLast ? (
                <AppLink
                  href={item.href}
                  className={`transition-colors ${
                    inverse
                      ? 'text-[#B8C0D4] hover:text-[#FAF9F6]'
                      : 'text-[#4A5162] hover:text-purple'
                  }`}
                >
                  {item.label}
                </AppLink>
              ) : (
                <span className={inverse ? 'text-[#FAF9F6]' : 'text-[#040C24]'}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Editorial FAQ Accordion with hairline dividers (no heavy boxes).
 */
export function Accordion({
  items,
  dark = false,
}: {
  items: ReadonlyArray<{ category?: string; question: string; answer: string }>;
  dark?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div
      className={`divide-y border-y ${
        dark
          ? 'divide-[#FAF9F6]/15 border-[#FAF9F6]/15'
          : 'divide-[#0B0B1A]/12 border-[#0B0B1A]/12'
      }`}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="py-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full min-h-[44px] items-start justify-between gap-6 text-left"
            >
              <div>
                {item.category && (
                  <span
                    className={`editorial-kicker mb-2 block ${
                      dark ? 'text-purple-soft' : 'text-purple'
                    }`}
                  >
                    {item.category}
                  </span>
                )}
                <span
                  className={`font-display text-xl font-medium leading-snug tracking-tight sm:text-[22px] ${
                    dark ? 'text-[#FAF9F6]' : 'text-[#0B0B1A]'
                  }`}
                >
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-200 ${
                  dark ? 'text-[#FAF9F6]' : 'text-[#0B0B1A]'
                } ${isOpen ? (dark ? 'rotate-180 text-purple-soft' : 'rotate-180 text-purple') : ''}`}
                strokeWidth={1.5}
              />
            </button>
            {isOpen && (
              <div className="pt-4">
                <p
                  className={`editorial-body ${
                    dark ? 'text-[#C2C8D8]' : 'text-[#4A5162]'
                  }`}
                >
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Consistent editorial CTA banner before the footer.
 */
export function CtaBanner({
  eyebrow = 'Start a conversation',
  title = 'Ready to build something enduring?',
  description = 'Share your timeline, goals, and product scope. We will respond with a clear, structured next step.',
  primaryLabel = 'Start a project',
  primaryHref = '/contact',
  secondaryLabel = brand.email,
  secondaryHref = `mailto:${brand.email}`,
  dark = true,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  dark?: boolean;
}) {
  return (
    <section
      data-theme={dark ? 'light' : 'dark'}
      className={`border-t py-16 sm:py-20 ${
        dark
          ? 'border-[#0B0B1A]/12 bg-[#FAF9F6]'
          : 'border-[#FAF9F6]/15 bg-[#0D0E1F]'
      }`}
    >
      <div className="editorial-container">
        {/* Intentional 18px curved highlight panel with subtle 3D floating shapes */}
        <div
          className={`editorial-panel-curved relative overflow-hidden border p-8 sm:p-12 lg:p-14 ${
            dark
              ? 'border-[#0B0B1A] bg-[#0D0E1F] text-[#FAF9F6]'
              : 'border-[#0B0B1A]/15 bg-[#FAF9F6] text-[#0B0B1A]'
          }`}
        >
          <div className="pointer-events-none absolute right-6 top-6 hidden h-44 w-60 opacity-90 lg:block">
            <LazyThreeLogo mode="cta" dark={dark} className="h-full w-full" />
          </div>
          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={`editorial-kicker ${dark ? 'text-purple-soft' : 'text-purple'}`}>
                {eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-5xl">
                {title}
              </h2>
              <p
                className={`editorial-body mt-5 ${
                  dark ? 'text-[#B8C0D4]' : 'text-[#4A5162]'
                }`}
              >
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
              <AppLink href={primaryHref} className="btn-primary">
                {primaryLabel}
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </AppLink>
              <AppLink
                href={secondaryHref}
                className={dark ? 'btn-secondary-inverse' : 'btn-secondary'}
              >
                {secondaryLabel}
              </AppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Accessible inline Toast / Alert notification.
 */
export function ToastBanner({
  tone = 'success',
  message,
  onClose,
}: {
  tone?: 'success' | 'error';
  message: string;
  onClose?: () => void;
}) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start justify-between gap-3 rounded-[6px] border p-4 text-[15px] ${
        tone === 'error'
          ? 'border-[#B91C1C]/35 bg-[#FEF2F2] text-[#B91C1C]'
          : 'border-[#15803D]/35 bg-[#F0FDF4] text-[#15803D]'
      }`}
    >
      <div className="flex items-start gap-3">
        {tone === 'error' ? (
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.5} />
        ) : (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.5} />
        )}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss message"
          className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] hover:bg-black/5"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}

/**
 * Two-column editorial row used inside Case Studies and About/Process sections.
 */
export function EditorialRow({
  index,
  label,
  dark = false,
  children,
}: {
  index: string;
  label: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`grid gap-6 border-t py-10 sm:py-12 lg:grid-cols-12 lg:gap-12 ${
        dark ? 'border-[#FAF9F6]/18' : 'border-[#0B0B1A]/12'
      }`}
    >
      <div className="lg:col-span-4">
        <p className={`editorial-kicker ${dark ? 'text-purple-soft' : 'text-purple'}`}>
          {index} / {label}
        </p>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </div>
  );
}
