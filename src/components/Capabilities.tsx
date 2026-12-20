import { ArrowRight, Compass, Layers, Rocket } from 'lucide-react';
import { AppLink } from './AppLink';
import { PerspectiveHeading, Tilt3D } from './MotionEffects';
import { serviceHighlights } from '../lib/site';

const icons = [Compass, Layers, Rocket];

export function Capabilities() {
  return (
    <section
      id="capabilities"
      data-theme="dark"
      className="border-b border-[#FAF9F6]/15 bg-[#0D0E1F] py-20 text-[#FAF9F6] sm:py-24"
    >
      <div className="editorial-container">
        {/* Section header with subtle 3D perspective entrance */}
        <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <PerspectiveHeading className="lg:col-span-8">
            <span className="editorial-kicker block text-purple-soft">
              01 / Capabilities
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#FAF9F6] sm:text-5xl">
              Digital systems, delivered with editorial discipline.
            </h2>
            <p className="editorial-body mt-5 text-[#C2C8D8]">
              We do not sell generic templates. We architect the exact positioning, interface system, and production codebase your team needs.
            </p>
          </PerspectiveHeading>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <AppLink href="/services" className="btn-secondary-inverse">
              Explore all services
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </AppLink>
          </div>
        </div>

        {/* Dark-surface organized cards (10px radius, visible border) */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceHighlights.map((service, index) => {
            const Icon = icons[index] ?? Compass;
            return (
              <div key={service.title}>
                <Tilt3D className="h-full">
                  <article className="editorial-card editorial-card-interactive group flex h-full flex-col justify-between p-8">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#FAF9F6]/20 bg-[#0D0E1F] text-purple-soft transition-colors group-hover:border-purple group-hover:bg-purple group-hover:text-white">
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <span className="font-mono text-xs tracking-[0.18em] text-[#C2C8D8]">
                          {service.number}
                        </span>
                      </div>

                      <h3 className="mt-7 font-display text-2xl font-medium tracking-tight text-[#FAF9F6]">
                        {service.title}
                      </h3>
                      <p className="editorial-body mt-3 text-[#C2C8D8]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-[#FAF9F6]/15 pt-5">
                      <AppLink
                        href={service.href}
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-purple-soft transition-colors hover:text-[#FAF9F6]"
                      >
                        View capability
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </AppLink>
                    </div>
                  </article>
                </Tilt3D>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
