import { isValidElement, type ReactNode } from 'react';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './EditorialUI';

type HeroAction = { label: string; href: string; variant?: 'primary' | 'secondary' };

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  meta,
  aside,
  breadcrumbs,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: HeroAction[] | ReactNode;
  meta?: ReactNode;
  aside?: ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  dark?: boolean;
}) {
  const renderActions = () => {
    if (!actions) return null;
    if (Array.isArray(actions)) {
      return actions.map((action) => (
        <AppLink
          key={action.href + action.label}
          href={action.href}
          className={
            action.variant === 'secondary'
              ? dark
                ? 'btn-secondary-inverse'
                : 'btn-secondary'
              : 'btn-primary'
          }
        >
          {action.label}
        </AppLink>
      ));
    }
    if (isValidElement(actions)) {
      return actions;
    }
    return null;
  };

  return (
    <section
      className={`border-b pt-28 pb-16 sm:pt-32 sm:pb-20 ${
        dark
          ? 'border-[#FAF9F6]/15 bg-[#040C24] text-[#FAF9F6]'
          : 'border-[#040C24]/12 bg-[#FAF9F6] text-[#040C24]'
      }`}
    >
      <div className="editorial-container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} inverse={dark} />}

        <div className={`grid gap-12 ${aside ? 'lg:grid-cols-12 lg:items-end' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple/30 bg-purple-light px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-purple">
              <span className="h-1.5 w-1.5 rounded-full bg-purple" />
              {eyebrow}
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>

            <p
              className={`editorial-body mt-5 ${
                dark ? 'text-[#B8C0D4]' : 'text-[#4A5162]'
              }`}
            >
              {description}
            </p>

            {actions && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {renderActions()}
              </div>
            )}
          </div>

          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>

        {meta && (
          <div
            className={`mt-10 border-t pt-6 ${
              dark ? 'border-[#FAF9F6]/15' : 'border-[#040C24]/12'
            }`}
          >
            {meta}
          </div>
        )}
      </div>
    </section>
  );
}
