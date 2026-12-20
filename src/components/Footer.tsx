import { useState, type FormEvent } from 'react';
import { AppLink } from './AppLink';
import { BrandMark } from './BrandMark';
import { ToastBanner } from './EditorialUI';
import { LazyThreeLogo } from './LazyThreeLogo';
import {
  brand,
  legalItems,
  navigationItems,
  secondaryNavItems,
  servicePages,
  socialItems,
} from '../lib/site';

export function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setFeedback('Thank you. Your address has been noted for studio dispatches.');
    setEmail('');
  };

  return (
    <footer className="no-print border-t-2 border-[#0B0B1A] bg-purple text-white">
      <div className="editorial-container py-16 sm:py-20">
        {/* Top editorial 4-column grid */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Studio Contact */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <div
                title="Hover or click to spin 3D mark"
                className="h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-[8px] border border-white/30 bg-[#0B0B1A]/20 p-1"
              >
                <LazyThreeLogo mode="footer" onPurple className="h-full w-full" />
              </div>
              <AppLink href="/" className="inline-flex flex-col leading-none">
                <span className="font-display text-xl font-bold tracking-[0.14em] text-white">
                  AURELIS
                </span>
                <span className="mt-1 font-mono text-[10px] font-medium tracking-[0.42em] text-white/90">
                  DIGITAL
                </span>
              </AppLink>
            </div>
            <p className="editorial-body mt-5 text-white/90">
              Boutique digital studio designing websites, product systems, and reliable AI workflows.
            </p>
            <div className="mt-6 space-y-2 text-[15px] text-white">
              <p>
                <AppLink
                  href={`mailto:${brand.email}`}
                  className="underline-offset-4 transition-all hover:underline"
                >
                  {brand.email}
                </AppLink>
              </p>
              <p>
                <AppLink
                  href={`tel:${brand.phone.replace(/\s/g, '')}`}
                  className="underline-offset-4 transition-all hover:underline"
                >
                  {brand.phone}
                </AppLink>
              </p>
              <p className="text-white/85">{brand.address}</p>
            </div>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2">
            <p className="editorial-kicker text-white">Studio</p>
            <nav aria-label="Footer studio navigation" className="mt-5 flex flex-col gap-3">
              {[...navigationItems, ...secondaryNavItems].map((item) => (
                <AppLink
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap text-[15px] text-white/85 underline-offset-4 transition-all hover:text-white hover:underline"
                >
                  {item.label}
                </AppLink>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <p className="editorial-kicker text-white">Capabilities</p>
            <nav aria-label="Footer services navigation" className="mt-5 flex flex-col gap-3">
              {servicePages.map((service) => (
                <AppLink
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="whitespace-nowrap text-[15px] text-white/85 underline-offset-4 transition-all hover:text-white hover:underline"
                >
                  {service.eyebrow}
                </AppLink>
              ))}
            </nav>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-4">
            <p className="editorial-kicker text-white">Studio Dispatch</p>
            <p className="editorial-body mt-4 text-white/90">
              Occasional notes on web architecture, design systems, and practical AI engineering.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-5">
              <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="you@company.com"
                  className="min-h-[44px] flex-1 rounded-[6px] border border-white/40 bg-white px-4 py-2.5 text-[15px] text-[#0B0B1A] placeholder:text-[#4A5162]/70 focus:border-[#0B0B1A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[6px] border border-[#0B0B1A] bg-[#0B0B1A] px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#181830]"
                >
                  Subscribe
                </button>
              </div>
              {status !== 'idle' && (
                <div className="mt-3">
                  <ToastBanner
                    tone={status === 'error' ? 'error' : 'success'}
                    message={feedback}
                    onClose={() => setStatus('idle')}
                  />
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar: single clean line on desktop */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/25 pt-8 lg:flex-row lg:items-center lg:justify-between lg:pr-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/90">
            © {year} {brand.name}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socialItems.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-white/90 underline-offset-4 transition-all hover:text-white hover:underline"
              >
                {item.label}
              </AppLink>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalItems.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-white/90 underline-offset-4 transition-all hover:text-white hover:underline"
              >
                {item.label}
              </AppLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
