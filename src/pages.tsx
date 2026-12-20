import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Compass,
  Layers,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { AppLink } from './components/AppLink';
import { BrandMark } from './components/BrandMark';
import { PageHero } from './components/PageHero';
import { AISection } from './components/AISection';
import { Capabilities } from './components/Capabilities';
import { Contact as ContactCta } from './components/Contact';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { LegalPage } from './components/LegalPage';
import { MultiStepEnquiryForm } from './components/ContactForm';
import {
  Accordion,
  BackToTop,
  CtaBanner,
  EditorialRow,
  ScrollProgress,
} from './components/EditorialUI';
import { LazyThreeLogo } from './components/LazyThreeLogo';
import {
  CustomCursor,
  Intro3DOverlay,
  PerspectiveHeading,
  Tilt3D,
} from './components/MotionEffects';
import { NavigationProvider, useNavigation } from './lib/navigation';
import {
  brand,
  caseStudies,
  engagementPackages,
  faqItems,
  processStages,
  serviceHighlights,
  servicePages,
  socialItems,
} from './lib/site';
import { useSeo } from './lib/seo';

type ServicePageData = (typeof servicePages)[number];

/* ───────────────────────────────────────────────────────────────────────────
   HOME PAGE
   ─────────────────────────────────────────────────────────────────────────── */
function HomePage() {
  useSeo(
    'Aurelis Digital | Websites, Design Systems & AI Solutions',
    'Aurelis Digital builds websites, product design systems, and practical AI solutions for ambitious brands.',
  );

  return (
    <>
      <Hero />
      <Capabilities />
      <Work />
      <AISection />

      {/* Process & FAQ Editorial Preview */}
      <section className="border-b border-[#040C24]/12 bg-[#FAF9F6] py-20 text-[#040C24] sm:py-24">
        <div className="editorial-container">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Process Summary */}
            <div className="lg:col-span-5">
              <PerspectiveHeading>
                <span className="editorial-kicker block text-purple">
                  04 / How We Work
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                  Four deliberate stages from brief to launch.
                </h2>
              </PerspectiveHeading>
              <p className="editorial-body mt-4 text-[#4A5162]">
                Every engagement follows a transparent sequence so stakeholders review real progress at every milestone.
              </p>

              <ol className="mt-8 divide-y divide-[#040C24]/12 border-y border-[#040C24]/12">
                {processStages.map((stage) => (
                  <li key={stage.step} className="flex items-baseline gap-4 py-4">
                    <span className="font-mono text-xs text-purple">{stage.step}</span>
                    <div>
                      <span className="font-display text-lg font-medium text-[#040C24]">
                        {stage.title}
                      </span>
                      <p className="editorial-body mt-1 text-[#4A5162]">
                        {stage.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <AppLink href="/process" className="btn-secondary">
                  Explore our process
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </AppLink>
              </div>
            </div>

            {/* FAQ Preview */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
                <div>
                  <span className="editorial-kicker block text-purple">
                    Common Questions
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                    Clarity before we begin.
                  </h2>
                </div>
                <AppLink
                  href="/faq"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#040C24] transition-colors hover:text-purple"
                >
                  All FAQs →
                </AppLink>
              </div>

              <Accordion items={faqItems.slice(0, 3)} />
            </div>
          </div>
        </div>
      </section>

      <ContactCta dark />
    </>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   ABOUT PAGE
   ─────────────────────────────────────────────────────────────────────────── */
function AboutPage() {
  useSeo(
    'About Aurelis Digital | Strategy, Design & Engineering',
    'Learn how Aurelis Digital blends strategy, editorial design, and engineering into dependable digital systems.',
  );

  return (
    <>
      <PageHero
        eyebrow="About Aurelis"
        title="Designing digital companies, not just marketing sites."
        description="Aurelis Digital is a boutique studio built for businesses that want a sharper brand presence, stronger product storytelling, and a disciplined engineering system."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        actions={[
          { label: 'Explore services', href: '/services' },
          { label: 'Start a project', href: '/contact', variant: 'secondary' },
        ]}
        aside={
          <div className="editorial-card p-6 sm:p-8">
            <BrandMark variant="dark" className="mb-6" imageClassName="max-h-10 w-auto" />
            <p className="editorial-body text-[#4A5162]">
              We partner with founders, marketing teams, and product stakeholders who need a studio capable of translating ambition into durable software.
            </p>
          </div>
        }
      />

      {/* Editorial Narrative */}
      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container">
          <EditorialRow dark index="01" label="What we believe">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FAF9F6]">
              Clarity outlasts decoration.
            </h2>
            <div className="mt-5 space-y-4">
              <p className="editorial-body text-[#C2C8D8]">
                Great digital work is not loud by default. It is clear, structured, and deeply considered.
              </p>
              <p className="editorial-body text-[#C2C8D8]">
                Brand and product should never fight each other. The strongest systems make positioning, typography, and interaction feel like one unified language.
              </p>
              <p className="editorial-body text-[#C2C8D8]">
                Quality means removing friction, ambiguity, and generic compromises from the user journey.
              </p>
            </div>
          </EditorialRow>

          <EditorialRow dark index="02" label="Our approach">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FAF9F6]">
              Built in tight, transparent milestones.
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {processStages.map((stage) => (
                <div
                  key={stage.step}
                  className="editorial-card p-5"
                >
                  <span className="font-mono text-xs text-purple-soft">{stage.step}</span>
                  <h3 className="mt-2 font-display text-lg font-medium text-[#FAF9F6]">
                    {stage.title}
                  </h3>
                  <p className="editorial-body mt-2 text-[#C2C8D8]">
                    {stage.summary}
                  </p>
                </div>
              ))}
            </div>
          </EditorialRow>
        </div>
      </section>

      {/* Leadership Section (Light) */}
      <section data-theme="light" className="border-t border-[#0B0B1A]/12 bg-[#FAF9F6] py-20 text-[#0B0B1A] sm:py-24">
        <div className="editorial-container">
          <div className="max-w-2xl pb-12">
            <p className="editorial-kicker text-purple">Leadership</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              The people behind Aurelis.
            </h2>
            <p className="editorial-body mt-4 text-[#4A5162]">
              Aurelis Digital is led by a focused founding team across product strategy, interface design, full-stack engineering, and practical AI systems.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: 'Soham Kale',
                role: 'Founder & CTO',
                bio: 'Drives AI innovation, intelligent automation, and emerging technologies, building practical systems that help businesses scale.',
                href: 'https://soham.aurelis-digital.com/',
              },
              {
                name: 'Aditya Kale',
                role: 'Founder & CEO',
                bio: 'Leads product strategy, software architecture, and UI/UX design systems with a focus on clarity and technical excellence.',
                href: 'https://aditya.aurelis-digital.com/',
              },
              {
                name: 'Mayur Kaithwas',
                role: 'Co-Founder - CGO',
                bio: 'Specializes in full-stack engineering, building modern front-end experiences and reliable backend systems.',
                href: '',
              },
            ].map((member) => (
              <div key={member.name}>
                <Tilt3D className="h-full">
                  <article className="editorial-card editorial-card-interactive flex h-full flex-col justify-between p-8">
                  <div>
                    <div className="h-[2px] w-10 bg-purple" />
                    <h3 className="mt-6 font-display text-2xl font-medium text-[#0B0B1A]">
                      {member.name}
                    </h3>
                    <p className="editorial-kicker mt-2 text-purple">{member.role}</p>
                    <p className="editorial-body mt-5 text-[#4A5162]">{member.bio}</p>
                  </div>

                  <div className="mt-8 border-t border-[#0B0B1A]/12 pt-5">
                    {member.href ? (
                      <AppLink
                        href={member.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0B0B1A] transition-colors hover:text-purple"
                      >
                        Visit Profile
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </AppLink>
                    ) : (
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4A5162]">
                        Full-Stack Engineering
                      </span>
                    )}
                  </div>
                </article>
                </Tilt3D>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner dark />
    </>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SERVICES PAGE
   ─────────────────────────────────────────────────────────────────────────── */
function ServicesPage() {
  useSeo(
    'Services | Aurelis Digital',
    'Strategy systems, product design, custom websites, and AI automation from Aurelis Digital.',
  );

  const categories = ['All', 'Websites', 'Product', 'AI & Automation'] as const;
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? servicePages
      : servicePages.filter((s) => s.category === activeCategory);

  const iconMap = {
    'premium-websites': Compass,
    'web-applications': Layers,
    'ai-agents': Bot,
    'business-automation': Workflow,
    'landing-pages': Rocket,
  } as const;

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything required to launch like a category leader."
        description="Aurelis Digital designs and engineers the brand, web, and automation layers your business needs to operate at full clarity."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        actions={[
          { label: 'Schedule consultation', href: '/contact' },
          { label: 'View engagement tiers', href: '/pricing', variant: 'secondary' },
        ]}
      />

      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FAF9F6]/15 pb-6">
            <span className="editorial-kicker text-[#C2C8D8]">Filter by discipline</span>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {categories.map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-[40px] rounded-[6px] border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      selected
                        ? 'border-purple bg-purple text-white'
                        : 'border-[#FAF9F6]/25 bg-[#181830] text-[#FAF9F6] hover:border-purple-soft'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flat 1px-bordered Service Cards with subtle 3D hover tilt */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service) => {
              const Icon = iconMap[service.slug] ?? Compass;
              return (
                <div key={service.slug}>
                  <Tilt3D className="h-full">
                    <article className="editorial-card editorial-card-interactive flex h-full flex-col justify-between p-8">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#FAF9F6]/20 bg-[#0D0E1F] text-purple-soft">
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <span className="rounded-full border border-[#FAF9F6]/15 bg-[#0D0E1F] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C2C8D8]">
                          {service.category}
                        </span>
                      </div>

                      <h2 className="mt-6 font-display text-2xl font-medium text-[#FAF9F6]">
                        {service.eyebrow}
                      </h2>
                      <p className="editorial-body mt-3 text-[#C2C8D8]">
                        {service.description}
                      </p>

                      <ul className="mt-6 space-y-2 border-t border-[#FAF9F6]/15 pt-5 text-[15px] text-[#FAF9F6]">
                        {service.deliverables.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <Check className="h-4 w-4 shrink-0 text-purple-soft" strokeWidth={1.75} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-[#FAF9F6]/15 pt-5">
                      <AppLink
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-purple-soft hover:text-[#FAF9F6]"
                      >
                        Explore {service.eyebrow}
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

      {/* Core Pillars */}
      <section className="border-t border-[#040C24]/12 bg-[#F3F2EE] py-16 text-[#040C24] sm:py-20">
        <div className="editorial-container grid gap-8 md:grid-cols-3">
          {serviceHighlights.map((highlight) => (
            <div key={highlight.title} className="border-t border-[#040C24]/20 pt-6">
              <span className="font-mono text-xs text-purple">{highlight.number}</span>
              <h3 className="mt-3 font-display text-xl font-medium text-[#040C24]">
                {highlight.title}
              </h3>
              <p className="editorial-body mt-2 text-[#4A5162]">{highlight.description}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner dark />
    </>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SERVICE DETAIL PAGE (Fixes the severe dark-on-dark contrast bug!)
   ─────────────────────────────────────────────────────────────────────────── */
function ServiceDetailPage({ service }: { service: ServicePageData }) {
  useSeo(
    `${service.eyebrow} | Aurelis Digital`,
    `${service.title} from Aurelis Digital. Strategy, design, and engineering support.`,
  );

  const darkHero = service.slug === 'ai-agents' || service.slug === 'business-automation';

  return (
    <>
      <PageHero
        dark={darkHero}
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.description}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.eyebrow },
        ]}
        actions={[{ label: 'Book discovery call', href: '/contact' }]}
        aside={
          <div
            className={`rounded-[10px] border p-6 ${
              darkHero
                ? 'border-[#FAF9F6]/15 bg-[#0B0D18] text-[#FAF9F6]'
                : 'border-[#040C24]/15 bg-white text-[#040C24]'
            }`}
          >
            <p
              className={`editorial-kicker ${
                darkHero ? 'text-purple-soft' : 'text-purple'
              }`}
            >
              Engagement Focus
            </p>
            <ul className="mt-5 divide-y divide-current/12">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3 text-[15px]">
                  <Check
                    className={`h-4 w-4 shrink-0 ${
                      darkHero ? 'text-purple-soft' : 'text-purple'
                    }`}
                    strokeWidth={1.75}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* High-contrast light editorial breakdown */}
      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container">
          <EditorialRow dark index="01" label="Overview">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FAF9F6]">
              What this service covers
            </h2>
            <p className="editorial-body mt-4 text-[#C2C8D8]">{service.overview}</p>
          </EditorialRow>

          <EditorialRow dark index="02" label="Deliverables">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FAF9F6]">
              Tangible outputs
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.deliverables.map((item, idx) => (
                <div key={item} className="editorial-card p-5">
                  <span className="font-mono text-xs text-purple-soft">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-2 font-display text-lg font-medium text-[#FAF9F6]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </EditorialRow>

          <EditorialRow dark index="03" label="Expected Outcomes">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FAF9F6]">
              Built for measurable impact
            </h2>
            <ul className="mt-6 divide-y divide-[#040C24]/12 border-y border-[#FAF9F6]/15">
              {service.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 py-4 font-display text-lg font-medium text-[#FAF9F6]"
                >
                  <Check className="h-5 w-5 shrink-0 text-purple-soft" strokeWidth={1.75} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </EditorialRow>
        </div>
      </section>

      <CtaBanner dark={false} />
    </>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   WORK & CASE STUDY PAGES
   ─────────────────────────────────────────────────────────────────────────── */
function WorkPage() {
  useSeo(
    'Work | Aurelis Digital',
    'Selected case studies and client digital experiences engineered by Aurelis Digital.',
  );

  const filters = ['All', 'Websites', 'Design Systems', 'AI & Automation'] as const;
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');

  const items =
    filter === 'All'
      ? caseStudies
      : caseStudies.filter((item) => item.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Work Archive"
        title="Selected work built for clarity and trust."
        description="A curated archive of digital systems balancing editorial distinction with everyday usability and performance."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]}
        actions={[{ label: 'Start a project', href: '/contact' }]}
      />

      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FAF9F6]/15 pb-6">
            <span className="editorial-kicker text-[#C2C8D8]">Filter archive</span>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Work categories">
              {filters.map((cat) => {
                const selected = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(cat)}
                    className={`min-h-[40px] rounded-[6px] border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      selected
                        ? 'border-purple bg-purple text-white'
                        : 'border-[#FAF9F6]/25 bg-[#181830] text-[#FAF9F6] hover:border-purple-soft'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {items.length === 0 ? (
            <div className="editorial-card mt-12 p-12 text-center">
              <p className="editorial-kicker text-purple-soft">Archive Filter</p>
              <h2 className="mt-3 font-display text-2xl font-medium text-[#FAF9F6]">
                No public case studies in {filter} yet.
              </h2>
              <p className="editorial-body mx-auto mt-3 text-[#C2C8D8]">
                Additional client builds in this category are available on request during a discovery call.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setFilter('All')}
                  className="btn-secondary-inverse"
                >
                  Show all work
                </button>
                <AppLink href="/contact" className="btn-primary">
                  Request private samples
                </AppLink>
              </div>
            </div>
          ) : (
            <div className="mt-12 space-y-12">
              {items.map((item) => (
                <article
                  key={item.slug}
                  className="editorial-card editorial-card-interactive grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-7">
                    <AppLink href={`/work/${item.slug}`} className="group block overflow-hidden rounded-[6px]">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#0D0E1F]">
                        <img
                          src={item.image}
                          alt={item.caption}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    </AppLink>
                  </div>

                  <div className="lg:col-span-5">
                    <span className="inline-flex rounded-full border border-purple-soft/40 bg-purple/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-purple-soft">
                      {item.label}
                    </span>
                    <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#FAF9F6]">
                      {item.title}
                    </h2>
                    <p className="editorial-body mt-4 text-[#C2C8D8]">{item.description}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.stats.map((stat) => (
                        <span
                          key={stat}
                          className="rounded-full border border-[#FAF9F6]/20 bg-[#0D0E1F] px-3 py-1 font-mono text-[11px] text-[#FAF9F6]"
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
                        className="btn-secondary-inverse"
                      >
                        Visit Site
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </AppLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner dark={false} />
    </>
  );
}

function CaseStudyPage({ caseStudy }: { caseStudy: (typeof caseStudies)[number] }) {
  useSeo(
    `${caseStudy.title} | Aurelis Digital Case Study`,
    `${caseStudy.title} case study by Aurelis Digital. Project overview, challenge, solution, and stack.`,
  );

  return (
    <>
      <PageHero
        eyebrow={caseStudy.label}
        title={caseStudy.title}
        description={caseStudy.description}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work', href: '/work' },
          { label: caseStudy.title },
        ]}
        actions={[
          { label: 'Start a similar project', href: '/contact' },
          { label: 'Visit live site', href: caseStudy.link, variant: 'secondary' },
        ]}
        aside={
          <div className="editorial-card p-6">
            <p className="editorial-kicker text-purple">Key Focus Areas</p>
            <ul className="mt-4 divide-y divide-[#040C24]/10">
              {caseStudy.stats.map((stat) => (
                <li key={stat} className="py-3 font-display text-base font-medium text-[#040C24]">
                  {stat}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* Full-width editorial visual with caption */}
      <section data-theme="dark" className="border-b border-[#FAF9F6]/15 bg-[#0D0E1F] py-12 sm:py-16">
        <div className="editorial-container">
          <figure className="editorial-card p-3 sm:p-4">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#0D0E1F]">
              <img
                src={caseStudy.image}
                alt={caseStudy.caption}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 border-t border-[#FAF9F6]/15 pt-3 font-mono text-xs uppercase tracking-[0.16em] text-[#C2C8D8]">
              {caseStudy.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Two-column editorial narrative (no boxed cards, no duplicated Outcome) */}
      <section className="bg-[#FAF9F6] py-12 text-[#040C24] sm:py-16">
        <div className="editorial-container">
          <EditorialRow index="01" label="Overview">
            <p className="editorial-body text-[#040C24]">{caseStudy.overview}</p>
          </EditorialRow>

          <EditorialRow index="02" label="Challenge">
            <p className="editorial-body text-[#4A5162]">{caseStudy.challenge}</p>
          </EditorialRow>

          <EditorialRow index="03" label="Solution">
            <p className="editorial-body text-[#4A5162]">{caseStudy.solution}</p>
          </EditorialRow>

          <EditorialRow index="04" label="Technology Stack">
            <div className="flex flex-wrap gap-2">
              {caseStudy.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#040C24]/15 bg-white px-4 py-1.5 font-mono text-xs text-[#040C24]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </EditorialRow>

          <EditorialRow index="05" label="Outcome">
            <blockquote className="border-l-2 border-purple pl-6 font-display text-2xl font-medium leading-snug text-[#040C24]">
              {caseStudy.outcome}
            </blockquote>
          </EditorialRow>
        </div>
      </section>

      <CtaBanner dark />
    </>
  );
}

function ProjectNotFoundPage() {
  useSeo(
    'Project Not Found | Aurelis Digital',
    'The case study you are looking for could not be found.',
  );

  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Project not found."
        description="The case study you requested is not published or the URL has changed. Return to our archive to browse live work."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work', href: '/work' },
          { label: 'Not Found' },
        ]}
        actions={[{ label: 'Return to work', href: '/work' }]}
      />
      <CtaBanner dark={false} />
    </>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   PROCESS, PRICING, FAQ, AI SOLUTIONS
   ─────────────────────────────────────────────────────────────────────────── */
function ProcessPage() {
  useSeo(
    'Process | Aurelis Digital',
    'How Aurelis Digital takes projects from discovery framing to production launch.',
  );

  return (
    <>
      <PageHero
        eyebrow="Process"
        title="A disciplined four-stage delivery model."
        description="Designed to remove surprises. You review real architecture, visual systems, and live staging builds at every stage."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Process' }]}
        actions={[
          { label: 'Start a project', href: '/contact' },
          { label: 'View pricing', href: '/pricing', variant: 'secondary' },
        ]}
        aside={
          <div className="editorial-card h-56 overflow-hidden bg-[#F3F2EE] p-3">
            <LazyThreeLogo mode="pose" className="h-full w-full" />
          </div>
        }
      />

      <section data-theme="dark" className="bg-[#0D0E1F] py-12 text-[#FAF9F6] sm:py-16">
        <div className="editorial-container">
          {processStages.map((stage) => (
            <div key={stage.step}>
              <EditorialRow dark index={stage.step} label={stage.title}>
                <p className="editorial-body text-[#FAF9F6]">{stage.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {stage.artifacts.map((artifact) => (
                    <span
                      key={artifact}
                      className="rounded-full border border-[#FAF9F6]/25 bg-[#181830] px-3.5 py-1 font-mono text-xs text-[#FAF9F6]"
                    >
                      {artifact}
                    </span>
                  ))}
                </div>
              </EditorialRow>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner dark={false} />
    </>
  );
}

function PricingPage() {
  useSeo(
    'Pricing & Engagements | Aurelis Digital',
    'Scope-based engagement models for websites, design systems, and AI engineering at Aurelis Digital.',
  );

  return (
    <>
      <PageHero
        eyebrow="Engagements"
        title="Transparent scope models tailored to what you need."
        description="Every engagement is scoped clearly around deliverables, integrations, and timeline, never bloated with unnecessary retainer hours."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]}
        actions={[{ label: 'Request custom quote', href: '/contact' }]}
      />

      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container">
          <div className="grid gap-6 lg:grid-cols-3">
            {engagementPackages.map((pkg) => {
              const isFeatured = 'featured' in pkg && pkg.featured;
              return (
                <div key={pkg.id}>
                  <Tilt3D className="h-full">
                    <article
                      className={`editorial-card flex h-full flex-col justify-between p-8 ${
                      isFeatured ? 'border-purple' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="editorial-kicker text-purple-soft">{pkg.eyebrow}</span>
                        {isFeatured && (
                          <span className="rounded-full border border-purple-soft/40 bg-purple/20 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-purple-soft">
                            Most Popular
                          </span>
                        )}
                      </div>

                      <h2 className="mt-4 font-display text-2xl font-semibold text-[#FAF9F6]">
                        {pkg.title}
                      </h2>
                      <p className="editorial-body mt-3 text-[#C2C8D8]">{pkg.subtitle}</p>

                      <div className="mt-6 border-y border-[#FAF9F6]/15 py-4">
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FAF9F6]">
                          {pkg.pricingNote}
                        </p>
                      </div>

                      <ul className="mt-6 space-y-3 text-[15px] text-[#FAF9F6]">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-purple-soft" strokeWidth={1.75} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-4">
                      <AppLink
                        href="/contact"
                        className={isFeatured ? 'btn-primary w-full' : 'btn-secondary-inverse w-full'}
                      >
                        {pkg.ctaLabel}
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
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

      <CtaBanner dark={false} />
    </>
  );
}

function FAQPage() {
  useSeo(
    'FAQ | Aurelis Digital',
    'Frequently asked questions about Aurelis Digital services, process, ownership, and AI workflows.',
  );

  const cats = ['All', 'Process', 'Scope', 'AI & Automation', 'Engineering', 'Getting Started'] as const;
  const [selected, setSelected] = useState<(typeof cats)[number]>('All');

  const items =
    selected === 'All' ? faqItems : faqItems.filter((item) => item.category === selected);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions answered clearly."
        description="Everything clients typically ask before starting a website, product system, or AI engineering engagement."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
        actions={[{ label: 'Ask a specific question', href: '/contact' }]}
      />

      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container max-w-4xl">
          <div className="mb-8 flex flex-wrap gap-2">
            {cats.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`min-h-[40px] rounded-[6px] border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  selected === cat
                    ? 'border-purple bg-purple text-white'
                    : 'border-[#FAF9F6]/25 bg-[#181830] text-[#FAF9F6] hover:border-purple-soft-soft'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <Accordion dark items={items} />
        </div>
      </section>

      <CtaBanner dark={false} />
    </>
  );
}

function AISolutionsPage() {
  useSeo(
    'AI Solutions | Aurelis Digital',
    'AI strategy, content orchestration, and human-guided automation systems from Aurelis Digital.',
  );

  const useCases = [
    {
      id: 'workflow',
      label: 'Workflow Automation',
      headline: 'Eliminate manual handoffs across operations.',
      body: 'From lead routing and client onboarding to structured reporting, we connect your core tools with deterministic fallbacks and error monitoring.',
      points: [
        'Automated intake & structured CRM routing',
        'Validation & human escalation triggers',
        'Clean audit trails with zero brittle scripts',
      ],
    },
    {
      id: 'content',
      label: 'Content Systems',
      headline: 'Generate drafts without losing editorial tone.',
      body: 'We pair domain-specific style guides with approval gates so marketing and product teams ship accurate, brand-aligned material faster.',
      points: [
        'Brand voice & terminology constraints',
        'Side-by-side editorial review interfaces',
        'Structured CMS publishing workflows',
      ],
    },
    {
      id: 'insights',
      label: 'Insight Layers',
      headline: 'Turn scattered operational data into clear briefs.',
      body: 'Summarize customer enquiries, support logs, and project metrics into digestible executive snapshots ready for action.',
      points: [
        'Structured synthesis from verified sources',
        'Clear citation & source linking',
        'Scheduled team summaries',
      ],
    },
  ] as const;

  const [tab, setTab] = useState<(typeof useCases)[number]['id']>('workflow');
  const current = useCases.find((u) => u.id === tab) ?? useCases[0];

  return (
    <>
      <PageHero
        eyebrow="AI Solutions"
        title="AI systems that help teams move faster with control."
        description="We design practical AI layers that support content operations, creative review, and workflow automation without making your brand feel generic."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'AI Solutions' }]}
        actions={[{ label: 'Discuss an AI build', href: '/contact' }]}
      />

      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container">
          <div className="flex flex-wrap gap-2 border-b border-[#FAF9F6]/15 pb-6" role="tablist">
            {useCases.map((u) => (
              <button
                key={u.id}
                type="button"
                role="tab"
                aria-selected={tab === u.id}
                onClick={() => setTab(u.id)}
                className={`min-h-[44px] rounded-[6px] border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                  tab === u.id
                    ? 'border-purple bg-purple text-white'
                    : 'border-[#FAF9F6]/25 bg-[#181830] text-[#FAF9F6] hover:border-purple-soft-soft'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>

          <div className="editorial-card mt-10 grid gap-10 p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-purple-soft">
                <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                {current.label}
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#FAF9F6]">
                {current.headline}
              </h2>
              <p className="editorial-body mt-4 text-[#C2C8D8]">{current.body}</p>
            </div>

            <div className="border-t border-[#FAF9F6]/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="editorial-kicker text-[#C2C8D8]">Included Guardrails</p>
              <ul className="mt-5 space-y-4">
                {current.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-[16px] text-[#FAF9F6]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-purple-soft" strokeWidth={1.75} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner dark={false} />
    </>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   CONTACT PAGE (Multi-step Form + Studio Map, zero dev placeholders)
   ─────────────────────────────────────────────────────────────────────────── */
function ContactPage() {
  useSeo(
    'Contact | Aurelis Digital',
    'Start a project with Aurelis Digital. Share your scope, timeline, and goals.',
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you’re building."
        description="Complete our three-step brief or reach out directly by email or phone. We respond with a focused plan and next steps."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        actions={[{ label: 'Email us directly', href: `mailto:${brand.email}` }]}
        aside={
          <div className="editorial-card h-52 overflow-hidden bg-[#F3F2EE] p-3">
            <LazyThreeLogo mode="pose" className="h-full w-full" />
          </div>
        }
      />

      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container grid gap-12 lg:grid-cols-12">
          {/* Left Studio Details & Real Map */}
          <div className="space-y-8 lg:col-span-5">
            <div className="editorial-card p-8">
              <p className="editorial-kicker text-purple-soft">Studio Contact</p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#FAF9F6]">
                Direct channels
              </h2>

              <div className="mt-6 space-y-5 border-t border-[#FAF9F6]/15 pt-6 text-[16px]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-purple-soft" strokeWidth={1.5} />
                  <p className="text-[#C2C8D8]">{brand.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-purple-soft" strokeWidth={1.5} />
                  <AppLink
                    href={`mailto:${brand.email}`}
                    className="text-[#FAF9F6] transition-colors hover:text-purple-soft-soft"
                  >
                    {brand.email}
                  </AppLink>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-purple-soft" strokeWidth={1.5} />
                  <AppLink
                    href={`tel:${brand.phone.replace(/\s/g, '')}`}
                    className="text-[#FAF9F6] transition-colors hover:text-purple-soft-soft"
                  >
                    {brand.phone}
                  </AppLink>
                </div>
              </div>

              <div className="mt-8 border-t border-[#FAF9F6]/15 pt-6">
                <p className="editorial-kicker text-[#C2C8D8]">Social &amp; Code</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {socialItems.map((item) => (
                    <AppLink
                      key={item.href}
                      href={item.href}
                      className="rounded-[6px] border border-[#FAF9F6]/25 bg-[#0D0E1F] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:border-purple-soft hover:text-purple-soft-soft"
                    >
                      {item.label}
                    </AppLink>
                  ))}
                </div>
              </div>
            </div>

            {/* Real Embedded Location Map (Bibwewadi, Pune) */}
            <div className="editorial-card p-3">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#0D0E1F]">
                <iframe
                  title="Aurelis Digital Studio Location, Bibwewadi, Pune"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=73.8540%2C18.4680%2C73.8740%2C18.4820&layer=mapnik"
                  loading="lazy"
                  className="h-full w-full border-0"
                />
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C2C8D8]">
                Bibwewadi · Pune, Maharashtra
              </p>
            </div>
          </div>

          {/* Multi-Step Form */}
          <div className="lg:col-span-7">
            <MultiStepEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   LEGAL PAGES (Clean numbering, real bullet lists, DPDP-aware, A4 printable)
   ─────────────────────────────────────────────────────────────────────────── */
function PrivacyPolicyPage() {
  useSeo('Privacy Policy | Aurelis Digital', 'Privacy policy for Aurelis Digital.');
  return (
    <LegalPage
      title="Privacy Policy"
      effectiveDate="August 4, 2026"
      description="Aurelis Digital respects your privacy and is committed to protecting your personal information. This Privacy Policy explains what information we collect, how we use it, and your rights."
      sections={[
        {
          heading: 'Introduction',
          paragraphs: [
            'Welcome to Aurelis Digital ("we," "our," or "us"). We are committed to safeguarding the privacy of visitors to our website and individuals who submit enquiries to our studio.',
            'By accessing or using our website, you agree to the practices described in this Privacy Policy.',
          ],
        },
        {
          heading: 'Information We Collect',
          paragraphs: [
            'We collect only the information reasonably necessary to respond to enquiries and keep our website reliable:',
          ],
          bullets: [
            'Information you provide directly through forms or email: name, work email address, company name, project scope, and message details.',
            'Technical and usage data collected automatically by standard web servers: browser type, device characteristics, IP address, and pages visited.',
          ],
        },
        {
          heading: 'How We Use Information',
          paragraphs: ['We use collected information strictly to:'],
          bullets: [
            'Respond to project enquiries, prepare proposals, and deliver contracted services.',
            'Operate, maintain, and improve website reliability, security, and performance.',
            'Comply with applicable legal and regulatory obligations.',
          ],
        },
        {
          heading: 'Cookies & Essential Storage',
          paragraphs: [
            'We limit browser storage to essential functionality and basic operational metrics. You can control or disable cookies through your browser settings at any time.',
          ],
        },
        {
          heading: 'Data Sharing & Third-Party Links',
          paragraphs: [
            'We do not sell, rent, or trade your personal information. Trusted infrastructure providers (such as hosting or email delivery tools) process data solely on our behalf under confidentiality obligations.',
            'Our website links to external websites (such as client launches and social profiles) whose privacy practices we do not control.',
          ],
        },
        {
          heading: 'Data Security & Retention',
          paragraphs: [
            'We implement reasonable administrative and technical safeguards to protect personal data against unauthorized access or disclosure. Enquiry records are retained only as long as necessary to fulfill business communication or legal requirements.',
          ],
        },
        {
          heading: 'Your Rights',
          paragraphs: [
            'Depending on your jurisdiction (including India’s Digital Personal Data Protection Act, 2023), you may request access to, correction of, or erasure of your personal information, or withdraw consent for communications.',
          ],
        },
        {
          heading: 'Contact & Grievance Officer',
          paragraphs: [
            `To exercise your privacy rights or ask questions about this policy, contact us at ${brand.email} or write to ${brand.address}.`,
          ],
        },
      ]}
    />
  );
}

function TermsPage() {
  useSeo('Terms & Conditions | Aurelis Digital', 'Terms and conditions for using Aurelis Digital.');
  return (
    <LegalPage
      title="Terms & Conditions"
      effectiveDate="August 4, 2026"
      description="These Terms & Conditions govern your access to and use of the Aurelis Digital website and services."
      sections={[
        {
          heading: 'Acceptance of Terms',
          paragraphs: [
            'By accessing or using this website, you agree to be bound by these Terms & Conditions and all applicable laws. If you do not agree with any provision, please discontinue use of the site.',
          ],
        },
        {
          heading: 'Services',
          paragraphs: [
            'Aurelis Digital provides web design, software engineering, design systems, AI workflow consulting, and digital strategy services. Project scope, timelines, deliverables, and fees are governed by separate written proposals or master service agreements.',
          ],
        },
        {
          heading: 'Client Obligations',
          paragraphs: ['When engaging Aurelis Digital, clients agree to:'],
          bullets: [
            'Provide accurate project briefs, assets, and timely feedback at agreed milestones.',
            'Ensure all content, trademarks, and media supplied to Aurelis Digital are properly licensed.',
            'Make milestone payments according to the agreed schedule.',
          ],
        },
        {
          heading: 'Payments & Revisions',
          paragraphs: [
            'Commercial engagements follow the milestone schedule defined in the applicable project proposal:',
          ],
          bullets: [
            'Deposits or milestone invoices are payable prior to the corresponding sprint or launch phase.',
            'Scope revisions within the agreed milestone are included as specified; out-of-scope additions are quoted separately before work begins.',
          ],
        },
        {
          heading: 'Intellectual Property',
          paragraphs: [
            'All website copy, branding, and custom source code on aurelis-digital.com belong to Aurelis Digital. Upon full settlement of contracted project fees, ownership of bespoke client deliverables transfers as specified in the governing agreement.',
          ],
        },
        {
          heading: 'Confidentiality',
          paragraphs: [
            'Both parties agree to keep proprietary business plans, technical credentials, and unreleased project materials confidential.',
          ],
        },
        {
          heading: 'Limitation of Liability',
          paragraphs: [
            'To the maximum extent permitted by law, Aurelis Digital is not liable for indirect, incidental, or consequential damages arising from use of this website or third-party integrations beyond our control.',
          ],
        },
        {
          heading: 'Governing Law & Contact',
          paragraphs: [
            'These Terms are governed by the laws of India, with courts in Pune, Maharashtra having jurisdiction.',
            `For questions regarding these Terms, contact ${brand.email}.`,
          ],
        },
      ]}
    />
  );
}

function CookiesPolicyPage() {
  useSeo('Cookies Policy | Aurelis Digital', 'Cookie usage policy for Aurelis Digital.');
  return (
    <LegalPage
      title="Cookies Policy"
      effectiveDate="August 4, 2026"
      description="This Cookies Policy explains how Aurelis Digital uses cookies and similar browser technologies."
      sections={[
        {
          heading: 'What Are Cookies',
          paragraphs: [
            'Cookies are small text files placed on your browser by websites you visit to support core navigation, preferences, and security.',
          ],
        },
        {
          heading: 'How We Use Cookies',
          paragraphs: ['We restrict browser storage to functional and performance essentials:'],
          bullets: [
            'Essential navigation and state preservation during your session.',
            'Operational security and abuse prevention.',
          ],
        },
        {
          heading: 'Managing Preferences',
          paragraphs: [
            'You can clear or block cookies at any time through your browser privacy settings. Disabling essential storage may affect embedded third-party content.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [`Questions about this policy can be sent to ${brand.email}.`],
        },
      ]}
    />
  );
}

function DisclaimerPage() {
  useSeo('Disclaimer | Aurelis Digital', 'Disclaimer for Aurelis Digital.');
  return (
    <LegalPage
      title="Disclaimer"
      effectiveDate="August 4, 2026"
      description="General informational disclaimer governing content published on the Aurelis Digital website."
      sections={[
        {
          heading: 'General Information',
          paragraphs: [
            'All materials published on this website are provided for general informational purposes. While we aim to keep studio capabilities and case studies accurate, no express or implied warranties are made regarding completeness.',
          ],
        },
        {
          heading: 'Not Professional Legal or Financial Advice',
          paragraphs: [
            'Insights, articles, and service descriptions on this site do not constitute legal, tax, or financial advice. Consult qualified counsel for regulatory compliance specific to your organization.',
          ],
        },
        {
          heading: 'Third-Party Links',
          paragraphs: [
            'External links to client sites or partner services are provided for reference; Aurelis Digital is not responsible for external availability or third-party policies.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [`Questions regarding this disclaimer may be directed to ${brand.email}.`],
        },
      ]}
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   CUSTOM 404 PAGE (High-contrast light editorial, distinct links)
   ─────────────────────────────────────────────────────────────────────────── */
function NotFoundPage() {
  useSeo(
    'Page Not Found | Aurelis Digital',
    'The requested page could not be found on Aurelis Digital.',
  );

  const destinations = [
    {
      label: 'Home',
      href: '/',
      desc: 'Return to the studio overview, selected work, and core capabilities.',
    },
    {
      label: 'Services',
      href: '/services',
      desc: 'Explore websites, web applications, AI agents, and automation.',
    },
    {
      label: 'Work Archive',
      href: '/work',
      desc: 'Read our published case studies and inspect live client builds.',
    },
    {
      label: 'Contact',
      href: '/contact',
      desc: 'Start a three-step project brief or reach our team directly.',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="404 · Not Found"
        title="We couldn’t find that page."
        description="The link may be outdated or the route may have moved. Choose a destination below to continue exploring Aurelis Digital."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: '404' }]}
        actions={[
          { label: 'Go to Home', href: '/' },
          { label: 'Start a project', href: '/contact', variant: 'secondary' },
        ]}
      />

      <section data-theme="dark" className="flex-1 bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-24">
        <div className="editorial-container grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest) => (
            <AppLink
              key={dest.href}
              href={dest.href}
              className="editorial-card editorial-card-interactive group flex flex-col justify-between p-6"
            >
              <div>
                <span className="editorial-kicker text-purple-soft">{dest.label}</span>
                <p className="editorial-body mt-3 text-[#C2C8D8]">{dest.desc}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6] group-hover:text-purple-soft-soft">
                Visit {dest.label}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </AppLink>
          ))}
        </div>
      </section>
    </>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   ROUTER & SHELL
   ─────────────────────────────────────────────────────────────────────────── */
function RouteSwitch() {
  const { pathname } = useNavigation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const service = servicePages.find((item) => path === `/services/${item.slug}`);
  const workSlug = path.startsWith('/work/') ? path.slice('/work/'.length) : '';
  const workCaseStudy = workSlug ? caseStudies.find((item) => item.slug === workSlug) : undefined;

  if (service) return <ServiceDetailPage service={service} />;
  if (workSlug && !workCaseStudy) return <ProjectNotFoundPage />;
  if (workCaseStudy) return <CaseStudyPage caseStudy={workCaseStudy} />;

  switch (path) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/services':
      return <ServicesPage />;
    case '/work':
      return <WorkPage />;
    case '/process':
      return <ProcessPage />;
    case '/pricing':
      return <PricingPage />;
    case '/faq':
      return <FAQPage />;
    case '/ai-solutions':
      return <AISolutionsPage />;
    case '/contact':
      return <ContactPage />;
    case '/privacy-policy':
      return <PrivacyPolicyPage />;
    case '/terms':
    case '/terms-and-conditions':
      return <TermsPage />;
    case '/cookies-policy':
      return <CookiesPolicyPage />;
    case '/disclaimer':
      return <DisclaimerPage />;
    default:
      return <NotFoundPage />;
  }
}

function RoutedContent() {
  const { pathname } = useNavigation();
  return (
    <div key={pathname} className="aurelis-page-enter">
      <RouteSwitch />
    </div>
  );
}

export function AppPages() {
  return (
    <NavigationProvider>
      <Intro3DOverlay />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="flex flex-col">
        <RoutedContent />
      </main>
      <Footer />
      <BackToTop />
    </NavigationProvider>
  );
}
