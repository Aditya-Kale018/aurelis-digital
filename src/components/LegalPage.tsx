import { Download, Printer } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PageHero } from './PageHero';
import { CtaBanner } from './EditorialUI';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export function LegalPage({
  title,
  description,
  effectiveDate = 'August 4, 2026',
  sections,
}: {
  title: string;
  description: string;
  effectiveDate?: string;
  sections: LegalSection[];
}) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div className="no-print">
        <PageHero
          eyebrow="Legal &amp; Governance"
          title={title}
          description={description}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: title },
          ]}
          meta={
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#4A5162]">
                Effective Date: {effectiveDate}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={handlePrint} className="btn-secondary">
                  <Printer className="h-4 w-4" strokeWidth={1.5} />
                  Print
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  title="Opens your browser print dialog to Save as A4 PDF"
                  className="btn-primary"
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  Download PDF
                </button>
              </div>
            </div>
          }
        />
      </div>

      {/* Dark on-screen theme; @media print forces pure white background & black text */}
      <section data-theme="dark" className="bg-[#0D0E1F] py-16 text-[#FAF9F6] sm:py-20">
        <div className="editorial-container grid gap-12 lg:grid-cols-12">
          {/* Sticky Table of Contents (hidden in print) */}
          <aside className="no-print lg:col-span-4">
            <div className="editorial-card sticky top-24 p-6">
              <div className="flex items-center justify-between border-b border-[#FAF9F6]/15 pb-4">
                <p className="editorial-kicker text-purple-soft">Table of Contents</p>
                <span className="font-mono text-[11px] text-[#C2C8D8]">
                  {sections.length} sections
                </span>
              </div>
              <nav aria-label="Document sections" className="mt-4 space-y-1">
                {sections.map((section, idx) => (
                  <a
                    key={section.heading}
                    href={`#legal-section-${idx + 1}`}
                    className="flex items-baseline gap-3 rounded-[6px] px-2 py-2 text-[14px] text-[#C2C8D8] transition-colors hover:bg-[#FAF9F6]/10 hover:text-[#FAF9F6]"
                  >
                    <span className="font-mono text-[11px] text-purple-soft">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-medium">{section.heading}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Typeset Document Body */}
          <div className="lg:col-span-8">
            {/* Print-only formal A4 document masthead */}
            <div className="hidden border-b border-black pb-6 print:mb-6 print:block">
              <div className="flex items-center justify-between">
                <BrandMark variant="dark" imageClassName="max-h-10 w-auto" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                  Effective {effectiveDate}
                </span>
              </div>
              <h1 className="mt-6 font-display text-3xl font-semibold text-black">{title}</h1>
              <p className="mt-2 text-sm text-black/80">{description}</p>
            </div>

            <div className="divide-y divide-[#FAF9F6]/15 border-y border-[#FAF9F6]/15">
              {sections.map((section, idx) => (
                <article
                  key={section.heading}
                  id={`legal-section-${idx + 1}`}
                  className="legal-section scroll-mt-24 py-10 first:pt-0 sm:py-12"
                >
                  <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                      <span className="editorial-kicker text-purple-soft">
                        Section {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#FAF9F6] sm:text-2xl">
                        {section.heading}
                      </h2>
                    </div>

                    <div className="space-y-4 lg:col-span-8">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="editorial-body text-[#C2C8D8]">
                          {paragraph}
                        </p>
                      ))}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="list-disc space-y-2 pl-5 text-[17px] leading-[1.68] text-[#C2C8D8]">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="no-print">
        <CtaBanner dark />
      </div>
    </>
  );
}
