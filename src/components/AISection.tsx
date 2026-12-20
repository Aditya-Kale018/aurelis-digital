import { ArrowRight, Bot, Eye, FileText, Send, ShieldCheck } from 'lucide-react';
import { AppLink } from './AppLink';

const workflowSteps = [
  {
    step: '01',
    label: 'Brief',
    detail: 'Structured scope & brand rules',
    Icon: FileText,
  },
  {
    step: '02',
    label: 'Generate',
    detail: 'Drafting with domain context',
    Icon: Bot,
  },
  {
    step: '03',
    label: 'Review',
    detail: 'Human editorial approval gate',
    Icon: Eye,
  },
  {
    step: '04',
    label: 'Ship',
    detail: 'Published to live surfaces',
    Icon: Send,
  },
];

export function AISection() {
  return (
    <section
      id="ai"
      className="border-b border-[#FAF9F6]/15 bg-[#040C24] py-20 text-[#FAF9F6] sm:py-24"
    >
      <div className="editorial-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <span className="editorial-kicker block text-purple-soft">
              03 / AI Systems
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#FAF9F6] sm:text-5xl">
              Practical intelligence with human control.
            </h2>
            <p className="editorial-body mt-5 text-[#B8C0D4]">
              We build AI workflows that help teams brief, generate, review, and ship faster, governed by explicit guardrails so your brand never sounds automated.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#FAF9F6]/15 pt-8">
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-purple-soft" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display text-lg font-medium text-[#FAF9F6]">
                    Policy &amp; Tone Guardrails
                  </h3>
                  <p className="editorial-body mt-1 text-[#B8C0D4]">
                    Every agent workflow is constrained by approved editorial standards and human sign-off.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9">
              <AppLink href="/ai-solutions" className="btn-primary">
                Explore AI solutions
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </AppLink>
            </div>
          </div>

          {/* Right structured workflow grid (10px panel, 8px step cards) */}
          <div className="lg:col-span-6">
            <div className="rounded-[10px] border border-[#FAF9F6]/15 bg-[#0B0D18] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#FAF9F6]/15 pb-4">
                <span className="editorial-kicker text-purple-soft">
                  Orchestration Pipeline
                </span>
                <span className="rounded-full border border-purple/40 bg-purple/20 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-purple-soft">
                  Human-in-the-loop
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {workflowSteps.map(({ step, label, detail, Icon }) => (
                  <div
                    key={step}
                    className="rounded-[8px] border border-[#FAF9F6]/15 bg-[#040C24] p-5 transition-colors hover:border-purple"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-purple-soft" strokeWidth={1.5} />
                      <span className="font-mono text-xs text-[#B8C0D4]">{step}</span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-medium text-[#FAF9F6]">
                      {label}
                    </h3>
                    <p className="editorial-body mt-1 text-[#B8C0D4]">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
