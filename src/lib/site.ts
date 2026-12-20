export const brand = {
  name: 'Aurelis Digital',
  shortName: 'Aurelis',
  tagline: 'Architectural precision in digital form.',
  email: 'hello@aurelis-digital.com',
  phone: '+91 84210 18893',
  address: 'Aurelis Digital Studio, Bibwewadi, Pune, Maharashtra, India',
};

export const navigationItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];

export const secondaryNavItems = [
  { label: 'AI Solutions', href: '/ai-solutions' },
  { label: 'FAQ', href: '/faq' },
];

export const legalItems = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Cookies Policy', href: '/cookies-policy' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

export const socialItems = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/aurelis-digital/' },
  { label: 'Instagram', href: 'https://www.instagram.com/aurelis.digital/' },
  { label: 'GitHub', href: 'https://github.com/aurelis-digital' },
  { label: 'Email', href: `mailto:${brand.email}` },
];

export const serviceHighlights = [
  {
    number: '01',
    title: 'Strategy Systems',
    description: 'Positioning, information architecture, and stakeholder alignment for complex digital products.',
    href: '/services/premium-websites',
  },
  {
    number: '02',
    title: 'Product Design',
    description: 'Editorial interfaces, design systems, motion language, and conversion-focused user journeys.',
    href: '/services/web-applications',
  },
  {
    number: '03',
    title: 'Build & Launch',
    description: 'Fast front-end execution, content integration, QA, accessibility, and production readiness.',
    href: '/services/business-automation',
  },
];

export const servicePages = [
  {
    slug: 'premium-websites',
    category: 'Websites',
    eyebrow: 'Premium Websites',
    title: 'Premium websites that feel like a category leader on day one.',
    description:
      'We build high-end marketing sites with clear narrative structure, refined motion, and conversion-minded interactions that support enterprise sales conversations.',
    overview:
      'The goal is not just to look premium. The goal is to make the business feel more trustworthy, more modern, and more capable the moment someone lands on the homepage.',
    deliverables: ['Positioning-led IA', 'Design system direction', 'Motion and interaction polish', 'Launch QA and handoff'],
    outcomes: ['Sharper first impression', 'Higher trust signal', 'Cleaner lead generation'],
    cta: '/contact',
  },
  {
    slug: 'web-applications',
    category: 'Product',
    eyebrow: 'Web Applications',
    title: 'Web applications designed for clarity, speed, and scale.',
    description:
      'We craft product surfaces for complex workflows, dashboards, internal tools, and client portals that need to be simple under pressure.',
    overview:
      'Every interaction should reduce hesitation. We focus on structure, hierarchy, and systems thinking so the product stays understandable as it grows.',
    deliverables: ['Workflow design', 'Component architecture', 'State and error handling', 'Responsive build support'],
    outcomes: ['Lower support burden', 'Faster user adoption', 'Better product confidence'],
    cta: '/contact',
  },
  {
    slug: 'ai-agents',
    category: 'AI & Automation',
    eyebrow: 'AI Agents',
    title: 'AI agents that extend your team without diluting your brand.',
    description:
      'We design practical agent experiences for content, research, operations, and customer-facing orchestration with clear human oversight.',
    overview:
      'The emphasis is on usable systems, not hype. We define guardrails, prompts, workflows, and interfaces that make AI helpful, predictable, and on-brand.',
    deliverables: ['Agent workflow mapping', 'Prompt and policy design', 'Review and approval flows', 'Operational dashboards'],
    outcomes: ['Faster execution', 'Less repetitive work', 'More consistent output'],
    cta: '/contact',
  },
  {
    slug: 'business-automation',
    category: 'AI & Automation',
    eyebrow: 'Business Automation',
    title: 'Automation systems that remove busywork from the operating model.',
    description:
      'From lead routing to onboarding and reporting, we connect tools and workflows so teams spend more time on high-value work.',
    overview:
      'The right automation should feel invisible. We make the process more reliable and less manual without creating a brittle maze of dependencies.',
    deliverables: ['Process audit', 'Workflow automation', 'Tool integration planning', 'Monitoring and support'],
    outcomes: ['Reduced manual tasks', 'Fewer dropped handoffs', 'More reliable operations'],
    cta: '/contact',
  },
  {
    slug: 'landing-pages',
    category: 'Websites',
    eyebrow: 'Landing Pages',
    title: 'Landing pages built to convert without looking generic.',
    description:
      'We create campaign pages that move quickly, stay visually sharp, and support paid media, launches, or focused product offers.',
    overview:
      'A great landing page needs more than good copy. It needs pacing, hierarchy, proof, and a clear action path that earns the click.',
    deliverables: ['Campaign narrative', 'CTA hierarchy', 'Responsive build', 'Conversion QA'],
    outcomes: ['Better campaign focus', 'Higher conversion clarity', 'Faster launch cycles'],
    cta: '/contact',
  },
] as const;

export const processStages = [
  {
    step: '01',
    title: 'Discovery & Framing',
    summary: 'Align on positioning, audience journeys, technical constraints, and measurable launch goals.',
    artifacts: ['Stakeholder brief', 'Information architecture', 'Scope & milestone plan'],
  },
  {
    step: '02',
    title: 'Design System & Direction',
    summary: 'Establish typography, solid color hierarchy, layout rhythm, and interactive prototypes.',
    artifacts: ['Editorial design tokens', 'Key page wireframes', 'Component specification'],
  },
  {
    step: '03',
    title: 'Engineering & Integration',
    summary: 'Build responsive, accessible front-ends and integrate forms, CMS, analytics, or AI workflows.',
    artifacts: ['Production React codebase', 'Accessibility & keyboard QA', 'API & workflow hooks'],
  },
  {
    step: '04',
    title: 'Launch & Refinement',
    summary: 'Verify Lighthouse performance, SEO metadata, print/legal compliance, and clean client handoff.',
    artifacts: ['Production build audit', 'SEO & schema check', 'Team handover & documentation'],
  },
] as const;

export const engagementPackages = [
  {
    id: 'launch-sprint',
    eyebrow: 'Engagement 01',
    title: 'Focused Launch Sprint',
    subtitle: 'For campaigns, product launches, and high-converting landing pages.',
    pricingNote: 'Scoped by deliverables. Request a proposal.',
    features: [
      'Campaign narrative & messaging hierarchy',
      'Custom responsive design & build',
      'Form validation & analytics integration',
      'SEO metadata & performance QA',
    ],
    ctaLabel: 'Request Sprint Proposal',
  },
  {
    id: 'brand-web-system',
    eyebrow: 'Engagement 02',
    title: 'Full Website & Design System',
    subtitle: 'For ambitious companies ready to elevate their digital presence end-to-end.',
    pricingNote: 'Custom fixed-scope engagement',
    featured: true,
    features: [
      'Multi-page architecture & editorial direction',
      'Reusable component library & design tokens',
      'CMS / content structure & case study templates',
      'WCAG AA accessibility, SEO & legal print styling',
    ],
    ctaLabel: 'Start Full-Scope Brief',
  },
  {
    id: 'ai-product-partner',
    eyebrow: 'Engagement 03',
    title: 'AI & Product Engineering',
    subtitle: 'For web applications, internal tools, and human-in-the-loop AI automation.',
    pricingNote: 'Milestone or ongoing retainer',
    features: [
      'Workflow audit & AI guardrail architecture',
      'Custom agent interfaces & approval dashboards',
      'Tool & API integrations without brittle hacks',
      'Ongoing iteration, QA & operational support',
    ],
    ctaLabel: 'Discuss AI Build',
  },
] as const;

export const faqItems = [
  {
    category: 'Process',
    question: 'What does a typical engagement with Aurelis Digital look like?',
    answer:
      'Every project moves through four structured stages: Discovery & Framing, Design System & Direction, Engineering & Integration, and Launch & Refinement. You review real working builds at each milestone rather than waiting until the end.',
  },
  {
    category: 'Scope',
    question: 'Do you work with pre-built templates or design everything custom?',
    answer:
      'Everything is designed and engineered around your positioning, content hierarchy, and conversion goals. We build a reusable design token and component system tailored to your brand.',
  },
  {
    category: 'AI & Automation',
    question: 'How do you keep AI solutions reliable and on-brand?',
    answer:
      'We avoid black-box automation. Every AI workflow includes clear human review gates, structured prompts, policy guardrails, and fallback handling so output stays accurate and aligned with your brand voice.',
  },
  {
    category: 'Engineering',
    question: 'What happens after launch? Do we own the codebase?',
    answer:
      'Yes. Upon final milestone completion and handover, full ownership of the custom front-end codebase, design tokens, and documentation transfers to you cleanly.',
  },
  {
    category: 'Getting Started',
    question: 'How is pricing determined for a new project?',
    answer:
      'Pricing depends on page count, custom interaction complexity, CMS or backend integrations, and timeline. Share your goals via our multi-step project brief and we will respond with a clear scope breakdown.',
  },
] as const;

export const caseStudies = [
  {
    slug: 'beanery-cafe-and-eatery',
    category: 'Websites',
    label: 'Hospitality & Full-Stack Web',
    title: 'Beanery Cafe and Eatery',
    link: 'https://beaneryeatery.com',
    description:
      'A full-stack hospitality website and management platform for Pune’s all-day specialty café, bringing together storytelling, interactive menus, table reservations, events, and a custom admin portal.',
    image: '/beanery-cover.jpg',
    caption: 'Beanery Cafe and Eatery, Pune, India. Warm editorial hero featuring signature coffee, kitchen, and all-day dining navigation.',
    overview:
      'Beanery Cafe and Eatery is an all-day specialty coffee and dining destination in Pune, India. The website was engineered to translate the warmth and pace of the physical café (spanning traceable coffees, sourdough, pasta, desserts, and gatherings) into a fast, editorial digital presence built around everyday guest needs.',
    challenge:
      'The site had to unite rich editorial storytelling with heavy operational content: 66 photography slots originally totalling 134.6 MB, a multi-section food and beverage menu, brew guides, events, journal articles, table reservations, and a live location map, without sacrificing load speed, mobile readability, or the design’s exact typography and spacing.',
    solution:
      'We built a faithful React 18 and Vite front end backed by an Express 5 API, Neon PostgreSQL, and S3-compatible media storage. All 66 photographs were resized and converted to WebP (reducing total image weight from 134.6 MB down to 8.9 MB, averaging 138 KB per slot), paired with a custom-rendered OpenStreetMap locality map, interactive PDF flipbook menu support, GSAP motion choreography, and a dedicated admin portal for content and operational updates.',
    stack: [
      'React 18',
      'Vite',
      'Express 5',
      'Neon PostgreSQL',
      'AWS S3',
      'GSAP',
      'PDF Flipbook',
      'Web Push',
    ],
    outcome:
      'The launched experience gives Beanery Cafe and Eatery a cohesive flagship at beaneryeatery.com: cutting photography payload by ~93%, unifying menu discovery, table reservations, and online ordering into clear first-screen actions, and equipping the team with an internal admin console for ongoing updates.',
    stats: [
      '134.6 MB → 8.9 MB Media',
      '66 Optimised WebP Slots',
      'Full-Stack Admin & API',
    ],
  },
  {
    slug: 'spline-communication',
    category: 'Websites',
    label: 'Ongoing Project · Exhibition Design & Brand Activation',
    title: 'Spline Communication',
    link: 'https://spline-communication.aurelis-digital.com/',
    description:
      'Ongoing project: a bold, high-contrast digital flagship for an exhibition design and brand activation agency specializing in immersive environments and live brand experiences.',
    image: '/spline-cover.jpg',
    caption: 'Spline Communication flagship hero: bold monochrome and red editorial direction showcasing exhibition design, brand activation, and immersive experiences.',
    overview:
      'Spline Communication designs exhibition environments, brand activations, and immersive spatial experiences. Their digital presence is being built to match the physical scale and confidence of their work, communicating creative precision the moment a prospective client lands on the page.',
    challenge:
      'Exhibition and experiential agencies rely heavily on visual authority. The website has to present large-format event photography alongside bold editorial typography, keep navigation concise across Work, Clients, Services, About, and Contact, and make starting a new project unmistakable on every screen.',
    solution:
      'We are crafting a high-contrast black, white, and signal-red editorial layout anchored by oversized geometric display typography, atmospheric event imagery, a rotating View Work action badge, and a clear Start a Project flow, paired with dedicated routes for showcasing projects, client relationships, services, and authenticated portal access.',
    stack: [
      'Brand Direction',
      'UI/UX Design',
      'React',
      'Editorial Typography',
      'Responsive Web',
      'Motion',
      'Portal Access',
    ],
    outcome:
      'This is an ongoing project actively in progress at spline-communication.aurelis-digital.com, shaping a sharp studio identity online to turn exhibition design and brand activation capabilities into a cohesive digital experience built to win enquiries.',
    stats: [
      'Ongoing Project',
      'High-Contrast Brand System',
      'Client Enquiry & Portal Flow',
    ],
  },
  {
    slug: 'ember-bean',
    category: 'Websites',
    label: 'Hospitality & Brand Web',
    title: 'Ember & Bean',
    link: 'https://ember-bean.vercel.app/',
    description:
      'A specialty café digital experience crafted to showcase artisanal coffee, handcrafted food, and an inviting editorial brand story.',
    image: '/Ember&Bean.png',
    caption: 'Ember & Bean editorial web showcase: responsive menu and storytelling architecture.',
    overview:
      'Ember & Bean was designed as a modern digital experience for a specialty café brand. The goal was to capture the atmosphere of a boutique coffee house while making the website feel refined, inviting, and easy to navigate.',
    challenge:
      'The project required balancing editorial storytelling with practical usability. Every section needed to evoke warmth while keeping navigation effortless and ensuring menus, locations, and ordering remained immediately accessible.',
    solution:
      'We created a structured editorial layout supported by rich photography, clear typography, restrained motion, and balanced whitespace. Every interaction reinforces the handcrafted identity of the brand while maintaining fast performance across devices.',
    stack: [
      'Brand Identity',
      'UI/UX Design',
      'React',
      'Vite',
      'Motion',
      'Responsive Design',
    ],
    outcome:
      'The finished site positions Ember & Bean as a cohesive hospitality brand rather than a generic café listing, strengthening first impressions and making menu and location discovery effortless.',
    stats: [
      'Editorial Brand System',
      'Responsive Menu Experience',
      'Custom React Build',
    ],
  },
] as const;
