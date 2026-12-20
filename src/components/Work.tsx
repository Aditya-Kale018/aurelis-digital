import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppLink } from './AppLink';
import { PerspectiveHeading, Tilt3D } from './MotionEffects';
import { caseStudies } from '../lib/site';

export function Work() {
  return (
    <section
      id="work"
      className="border-b border-[#040C24]/12 bg-[#FAF9F6] py-20 text-[#040C24] sm:py-24"
    >
      <div className="editorial-container">
        <PerspectiveHeading className="flex flex-wrap items-end justify-between gap-6 border-b border-[#040C24]/12 pb-8">
          <div>
            <span className="editorial-kicker block text-purple">
              02 / Selected Work
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-5xl">
              Crafted for real brands.
            </h2>
          </div>
          <AppLink href="/work" className="btn-secondary">
            View work archive
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </AppLink>
        </PerspectiveHeading>

        <div className="mt-12 space-y-16">
          {caseStudies.map((item, index) => (
            <article
              key={item.slug}
              className="grid gap-10 lg:grid-cols-12 lg:items-center"
            >
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Tilt3D>
                  <AppLink
                    href={`/work/${item.slug}`}
                    className="editorial-card editorial-card-interactive group block p-3"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#F3F2EE]">
                      <img
                        src={item.image}
                        alt={item.caption}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </AppLink>
                </Tilt3D>
              </div>

              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="inline-flex items-center rounded-full border border-purple/30 bg-purple-light px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-purple">
                  {item.label}
                </span>

                <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[#040C24]">
                  {item.title}
                </h3>

                <p className="editorial-body mt-4 text-[#4A5162]">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.stats.map((stat) => (
                    <span
                      key={stat}
                      className="rounded-full border border-[#040C24]/15 bg-[#F3F2EE] px-3 py-1 font-mono text-[11px] text-[#040C24]"
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <AppLink href={`/work/${item.slug}`} className="btn-primary">
                    Read Case Study
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </AppLink>
                  <AppLink
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Live site
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </AppLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
