export type CrescitaService = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
  outcomes: string[];
  legacyId: number;
};

export const crescitaServices: CrescitaService[] = [
  {
    slug: "custom-software-development",
    title: "Custom software development",
    category: "Software engineering",
    summary: "Purpose-built software that fits how your business works, from the first workflow to the systems behind it.",
    detail: "We plan, design, and build dependable software around your team’s real processes. Crescita can take a product from an early brief to a production-ready platform, or improve an existing system without disrupting the work around it.",
    outcomes: ["Web platforms and internal tools", "API design and system integrations", "Modernisation of existing applications"],
    legacyId: 1,
  },
  {
    slug: "web-development",
    title: "Web development",
    category: "Web platforms",
    summary: "Fast, accessible websites and web applications that make complex products simple to use.",
    detail: "From company websites to rich web applications, we build responsive experiences with clear information architecture, reliable performance, and a maintainable foundation for future growth.",
    outcomes: ["Business and marketing websites", "Customer portals and web apps", "Content management and integrations"],
    legacyId: 2,
  },
  {
    slug: "mobile-app-development",
    title: "Mobile app development",
    category: "Mobile products",
    summary: "Useful mobile products for customers and teams, designed around the moments they need them.",
    detail: "We create mobile applications with considered flows, dependable integrations, and a consistent experience across supported devices. Product decisions stay connected to user needs and business goals throughout delivery.",
    outcomes: ["iOS and Android applications", "Cross-platform product development", "App integrations and ongoing releases"],
    legacyId: 3,
  },
  {
    slug: "product-design-ui-ux",
    title: "Product design and UI/UX",
    category: "Product experience",
    summary: "Clear product journeys and interfaces that help people get to the right outcome with less friction.",
    detail: "We turn research and product requirements into understandable user journeys, prototypes, and interface systems. Design and engineering work together so the finished product feels coherent and can be built well.",
    outcomes: ["Product discovery and user flows", "Wireframes and interactive prototypes", "Interface design and design systems"],
    legacyId: 4,
  },
  {
    slug: "cloud-devops",
    title: "Cloud and DevOps",
    category: "Cloud infrastructure",
    summary: "A more reliable path from code to production, supported by infrastructure that can scale with demand.",
    detail: "We help teams improve the environments and delivery practices behind their products. That can include cloud setup, deployment automation, observability, and practical improvements to reliability and release confidence.",
    outcomes: ["Cloud architecture and migration", "CI/CD pipelines and automation", "Monitoring, reliability, and cost reviews"],
    legacyId: 5,
  },
  {
    slug: "ai-automation",
    title: "AI and business automation",
    category: "Applied AI",
    summary: "Reduce repetitive work with practical automation that fits your data, systems, and people.",
    detail: "We identify workflows where automation can make a measurable difference, then connect suitable AI or rules-based tools to the systems your team already uses. The focus is on useful, reviewable outcomes and responsible handoffs.",
    outcomes: ["Workflow and document automation", "AI-enabled product features", "System integrations and human review flows"],
    legacyId: 6,
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce solutions",
    category: "Digital commerce",
    summary: "Shopping experiences that make products easy to find, purchase, and manage after checkout.",
    detail: "We build and improve commerce experiences across storefront, operations, and integrations. The result is a clear buying journey backed by dependable product, payment, and order workflows.",
    outcomes: ["Custom and platform-based storefronts", "Payments, inventory, and order integrations", "Conversion and performance improvements"],
    legacyId: 7,
  },
  {
    slug: "quality-assurance-support",
    title: "Quality assurance and support",
    category: "Product reliability",
    summary: "Keep software predictable as it changes, with testing and support built into the delivery cycle.",
    detail: "We help teams catch issues earlier and keep products healthy after launch. Quality practices are matched to the product, from focused manual checks to repeatable automated coverage and ongoing technical support.",
    outcomes: ["Functional and cross-device testing", "Automated regression checks", "Maintenance and technical support"],
    legacyId: 8,
  },
];

export const getCrescitaService = (id: string) => crescitaServices.find((service) => service.slug === id || String(service.legacyId) === id);
