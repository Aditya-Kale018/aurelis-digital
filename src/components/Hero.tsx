import { ArrowRight } from 'lucide-react';
import { AppLink } from './AppLink';
import { LazyThreeLogo } from './LazyThreeLogo';
import { EditorialMarquee } from './MotionEffects';

const studioPillars = [
  { label: '01 / Strategy', value: 'Positioning & IA' },
  { label: '02 / Design', value: 'Editorial Systems' },
  { label: '03 / Engineering', value: 'Production React' },
  { label: '04 / AI', value: 'Human-Guided Agents' },
];

const marqueeItems = [
  'Websites & Platforms',
  'Design Systems',
  'Product Engineering',
  'Human-Guided AI',
  'Editorial Motion',
];

export function Hero() {
  return (
    <>
      <section
        id="top"
        className="border-b border-[#040C24]/12 bg-[#FAF9F6] pt-28 pb-16 text-[#040C24] sm:pt-32 sm:pb-20"
      >
        <div className="editorial-container">
          {/* Top edition line */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#040C24]/12 pb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple/30 bg-purple-light px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-purple">
              <span className="h-1.5 w-1.5 rounded-full bg-purple" />
              Aurelis Digital · Studio
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4A5162]">
              Websites · Design Systems · AI Workflows
            </span>
          </div>

          {/* Asymmetric editorial grid with Interactive 3D Extruded Logo */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Headline & Actions */}
            <div className="lg:col-span-6">
              <h1 className="font-display text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#040C24] sm:text-[3.4rem] lg:text-[4rem]">
                Digital products engineered for{' '}
                <span className="text-purple">unmistakable clarity.</span>
              </h1>

              <p className="editorial-body mt-6 text-[#4A5162]">
                We partner with founders and product teams to design custom websites, cohesive UI systems, and practical AI workflows built for lasting trust.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppLink href="/contact" className="btn-primary">
                  Start a project
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </AppLink>
                <AppLink href="/work" className="btn-secondary">
                  Explore selected work
                </AppLink>
              </div>
            </div>

            {/* Interactive 3D Cel-Shaded Aurelis Logo Stage (Intentional 18px curved frame) */}
            <div className="lg:col-span-6">
              <div className="editorial-panel-curved border border-[#040C24]/15 bg-white p-3 shadow-[0_1px_3px_rgba(4,12,36,0.05)] sm:p-4">
                <div className="relative h-[320px] w-full overflow-hidden rounded-[12px] border border-[#040C24]/10 bg-[#F3F2EE] sm:h-[390px]">
                  <LazyThreeLogo mode="hero" className="h-full w-full" />
                  <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-[#040C24]/15 bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#040C24]">
                    Interactive 3D Mark
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hairline studio focus strip */}
          <div className="mt-14 grid gap-6 border-t border-[#040C24]/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {studioPillars.map((pillar) => (
              <div key={pillar.label}>
                <p className="editorial-kicker text-[#4A5162]">{pillar.label}</p>
                <p className="mt-2 font-display text-lg font-medium text-[#040C24]">
                  {pillar.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialMarquee items={marqueeItems} />
    </>
  );
}
