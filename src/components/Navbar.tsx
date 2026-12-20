import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppLink } from './AppLink';
import { BrandMark } from './BrandMark';
import { brand, navigationItems, secondaryNavItems } from '../lib/site';
import { useNavigation } from '../lib/navigation';

export function Navbar() {
  const { pathname } = useNavigation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const original = document.body.style.overflow;
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = original;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 border-b bg-[#FAF9F6] transition-all duration-200 ${
        scrolled ? 'border-[#040C24]/15' : 'border-[#040C24]/[0.08]'
      }`}
    >
      <div
        className={`editorial-container flex items-center justify-between gap-6 transition-all duration-200 ${
          scrolled ? 'h-14' : 'h-[72px]'
        }`}
      >
        <AppLink href="/" className="inline-flex shrink-0 items-center py-2">
          <BrandMark variant="dark" imageClassName="max-h-7 w-auto" />
        </AppLink>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navigationItems.map((item) => {
            const active = isActive(item.href);
            return (
              <AppLink
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap py-2 text-[14px] font-medium transition-colors ${
                  active
                    ? 'text-purple'
                    : 'text-[#4A5162] hover:text-[#040C24]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-purple"
                  />
                )}
              </AppLink>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <AppLink
            href="/contact"
            className="hidden min-h-[40px] items-center justify-center rounded-[6px] bg-purple px-5 py-2 text-[14px] font-medium text-white transition-colors hover:bg-purple-dark sm:inline-flex"
          >
            Start a project
          </AppLink>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#040C24]/20 bg-[#FAF9F6] text-[#040C24] transition-colors hover:border-[#040C24] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#FAF9F6] px-6 py-5 lg:hidden"
        >
          <div>
            <div className="flex h-12 items-center justify-between border-b border-[#040C24]/12 pb-4">
              <AppLink href="/" onClick={() => setMobileOpen(false)}>
                <BrandMark variant="dark" imageClassName="max-h-7 w-auto" />
              </AppLink>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#040C24]/20 text-[#040C24]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile links" className="mt-6 divide-y divide-[#040C24]/10 border-b border-[#040C24]/10">
              {[...navigationItems, ...secondaryNavItems].map((item) => {
                const active = isActive(item.href);
                return (
                  <AppLink
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[52px] items-center justify-between py-3 font-display text-2xl font-medium transition-colors ${
                      active ? 'text-purple' : 'text-[#040C24]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#4A5162]">
                      →
                    </span>
                  </AppLink>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 space-y-5 border-t border-[#040C24]/12 pt-6">
            <AppLink
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full"
            >
              Start a project
            </AppLink>
            <div className="space-y-1 text-sm text-[#4A5162]">
              <p>{brand.email}</p>
              <p>{brand.phone}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
