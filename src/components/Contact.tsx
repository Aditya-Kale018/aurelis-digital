import { CtaBanner } from './EditorialUI';

export function Contact({ dark = false }: { tone?: 'light' | 'dark'; dark?: boolean }) {
  return (
    <CtaBanner
      eyebrow="05 / Ready to begin"
      title="Let’s build the architecture of your next chapter."
      description="Share what you are launching, your timeline, and what success looks like. We will reply with a focused plan."
      primaryLabel="Start a project"
      primaryHref="/contact"
      dark={dark}
    />
  );
}
