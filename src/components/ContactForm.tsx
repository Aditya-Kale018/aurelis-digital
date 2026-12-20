import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ToastBanner } from './EditorialUI';
import { brand } from '../lib/site';

interface ContactFormData {
  projectType: string;
  timeline: string;
  scopeSummary: string;
  name: string;
  email: string;
  company: string;
  message: string;
}

const PROJECT_TYPES = [
  'Premium Website',
  'Web Application',
  'AI Agent',
  'Business Automation',
  'Landing Page',
];

const TIMELINES = [
  'Immediate (2–4 weeks)',
  'Near-term (1–2 months)',
  'Quarter ahead (2–3 months)',
  'Flexible / Exploring',
];

export function MultiStepEnquiryForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<ContactFormData>({
    projectType: '',
    timeline: '',
    scopeSummary: '',
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const update = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep = (targetStep: 1 | 2 | 3) => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1) {
      if (!form.projectType) nextErrors.projectType = 'Please select a primary service.';
    }
    if (targetStep === 2) {
      if (!form.timeline) nextErrors.timeline = 'Please choose your target timeline.';
      if (form.message.trim().length < 20) {
        nextErrors.message = 'Please share at least 20 characters about what you are building.';
      }
    }
    if (targetStep === 3) {
      if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
      if (!form.email.trim()) {
        nextErrors.email = 'Please enter your work email.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step) && step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateStep(3)) return;

    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setSubmitted(true);
      setStep(1);
      setForm({
        projectType: '',
        timeline: '',
        scopeSummary: '',
        name: '',
        email: '',
        company: '',
        message: '',
      });
    }, 350);
  };

  const stepLabels = ['01 Scope', '02 Brief', '03 Contact'];

  return (
    <div className="editorial-card p-6 sm:p-10">
      {/* Progress indicator */}
      <div className="border-b border-[#FAF9F6]/15 pb-6">
        <div className="flex items-center justify-between gap-2">
          {stepLabels.map((label, idx) => {
            const num = (idx + 1) as 1 | 2 | 3;
            const active = step === num;
            const done = step > num || submitted;
            return (
              <div key={label} className="flex flex-1 items-center gap-2">
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border font-mono text-xs ${
                    done
                      ? 'border-[#15803D] bg-[#15803D] text-white'
                      : active
                      ? 'border-purple bg-purple text-white'
                      : 'border-[#FAF9F6]/25 bg-[#0D0E1F] text-[#C2C8D8]'
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : num}
                </span>
                <span
                  className={`hidden font-mono text-[11px] uppercase tracking-[0.16em] sm:inline ${
                    active ? 'text-[#FAF9F6]' : 'text-[#C2C8D8]'
                  }`}
                >
                  {label}
                </span>
                {idx < 2 && <div className="h-px flex-1 bg-[#FAF9F6]/18" />}
              </div>
            );
          })}
        </div>
      </div>

      {submitted && (
        <div className="mt-6">
          <ToastBanner
            tone="success"
            message={`Your project brief has been received. We will review your scope and reply from ${brand.email}.`}
            onClose={() => setSubmitted(false)}
          />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        {step === 1 && (
          <div>
            <p className="editorial-kicker text-purple-soft">Step 01 / What are we building?</p>
            <h3 className="mt-2 font-display text-2xl font-medium text-[#FAF9F6]">
              Select your primary focus
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {PROJECT_TYPES.map((type) => {
                const selected = form.projectType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => update('projectType', type)}
                    className={`flex min-h-[52px] items-center justify-between rounded-[6px] border px-4 py-3 text-left text-[15px] font-medium transition-colors ${
                      selected
                        ? 'border-purple bg-purple text-white'
                        : 'border-[#FAF9F6]/20 bg-[#0D0E1F] text-[#FAF9F6] hover:border-purple-soft'
                    }`}
                  >
                    <span>{type}</span>
                    {selected && <Check className="h-4 w-4" strokeWidth={1.75} />}
                  </button>
                );
              })}
            </div>
            {errors.projectType && (
              <p className="mt-3 text-sm text-[#FCA5A5]" role="alert">
                {errors.projectType}
              </p>
            )}

            <div className="mt-8 flex justify-end">
              <button type="button" onClick={handleNext} className="btn-primary">
                Continue to brief
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <p className="editorial-kicker text-purple-soft">Step 02 / Timeline &amp; Context</p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#FAF9F6]">
                Share your timeline and goals
              </h3>
            </div>

            <div>
              <span className="editorial-kicker block text-[#C2C8D8]">Target Timeline</span>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {TIMELINES.map((item) => {
                  const selected = form.timeline === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => update('timeline', item)}
                      className={`min-h-[48px] rounded-[6px] border px-4 py-3 text-left text-[15px] transition-colors ${
                        selected
                          ? 'border-purple bg-purple font-medium text-white'
                          : 'border-[#FAF9F6]/20 bg-[#0D0E1F] text-[#FAF9F6] hover:border-purple-soft'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
              {errors.timeline && (
                <p className="mt-2 text-sm text-[#FCA5A5]" role="alert">
                  {errors.timeline}
                </p>
              )}
            </div>

            <label className="block">
              <span className="editorial-kicker block text-[#C2C8D8]">Project Brief</span>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                placeholder="Tell us what you are building, key pages or workflows needed, and what a successful launch looks like."
                className="editorial-input mt-2 w-full px-4 py-3"
              />
              {errors.message && (
                <span className="mt-2 block text-sm text-[#FCA5A5]" role="alert">
                  {errors.message}
                </span>
              )}
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button type="button" onClick={() => setStep(1)} className="btn-secondary-inverse">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                Back
              </button>
              <button type="button" onClick={handleNext} className="btn-primary">
                Continue to contact
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <p className="editorial-kicker text-purple-soft">Step 03 / Your Details</p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#FAF9F6]">
                Where should we send our response?
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="editorial-kicker block text-[#C2C8D8]">Full Name *</span>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Your name"
                  className="editorial-input mt-2 min-h-[46px] w-full px-4 py-2.5"
                />
                {errors.name && (
                  <span className="mt-1.5 block text-sm text-[#FCA5A5]" role="alert">
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="block">
                <span className="editorial-kicker block text-[#C2C8D8]">Work Email *</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="name@company.com"
                  className="editorial-input mt-2 min-h-[46px] w-full px-4 py-2.5"
                />
                {errors.email && (
                  <span className="mt-1.5 block text-sm text-[#FCA5A5]" role="alert">
                    {errors.email}
                  </span>
                )}
              </label>
            </div>

            <label className="block">
              <span className="editorial-kicker block text-[#C2C8D8]">
                Company / Organization (optional)
              </span>
              <input
                name="company"
                type="text"
                value={form.company}
                onChange={(e) => update('company', e.target.value)}
                placeholder="Company name"
                className="editorial-input mt-2 min-h-[46px] w-full px-4 py-2.5"
              />
            </label>

            <div className="border-t border-[#FAF9F6]/15 pt-4 text-sm text-[#C2C8D8]">
              Selected: <strong className="text-[#FAF9F6]">{form.projectType}</strong> ·{' '}
              <strong className="text-[#FAF9F6]">{form.timeline}</strong>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button type="button" onClick={() => setStep(2)} className="btn-secondary-inverse">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                Back
              </button>
              <button type="submit" disabled={busy} className="btn-primary">
                {busy ? 'Sending brief…' : 'Submit project brief'}
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
