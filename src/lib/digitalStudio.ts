import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import portfolioData from "@/data/portfolio-data";
import { teamData } from "@/data/team-data";
import { digitalStudioTestimonials } from "@/data/testimonial-data";
import { OFFICE_LOCATIONS, QUICK_LINKS, SOCIAL_LINKS, SOCIAL_URLS } from "@/data/footer-data";

type MediaDoc = { url?: string | null; alt?: string | null } | number | string | null | undefined;

const mediaUrl = (m: MediaDoc): string | null => (m && typeof m === "object" && m.url ? m.url : null);

const text = (value: string | null | undefined, fallback: string) => {
  const current = value?.replace(/\r\n/g, "\n").trim();
  return current && !RETIRED_TEXT.has(current) ? current : fallback;
};

/* ---------------------------------------------------------------- page */

export type DigitalStudioBrand = { src: string; alt: string; width: number; height: number; isWhite?: boolean };

const DEFAULT_BRANDS: DigitalStudioBrand[] = [
  ["y-med", "Y-Med"],
  ["panzer-it", "Panzer IT"],
  ["nutri-buddy", "Nutri Buddy"],
  ["navya-class", "Navya Class"],
  ["mindward", "Mindward"],
  ["kookies-coco-bark", "Kookies Coco Bark"],
  ["bharat-biomer", "Bharat Biomer"],
  ["beyond-body", "Beyond Body"],
].map(([file, alt]) => ({ src: `/assets/img/brand/new/${file}-white.png`, alt, width: 150, height: 58, isWhite: true }));

// Template text that was saved to the database before it was rewritten. It counts as "not edited",
// so the current default shows until someone enters new text in the admin.
const RETIRED_TEXT = new Set([
  "86+ reviews",
  "Helping world-class\ncompany by creative\ndesign.",
  "Let us Know how we can assist",
]);

const DEFAULT_PAGE = {
  heroPrefix: "We\nBuild",
  heroWords: ["Bold", "Brave", "Iconic"],
  heroSuffix: "Ideas",
  heroIntro: "We build websites, apps & campaigns that actually move the needle for growing brands.",
  heroButtonText: "Explore All Work",
  heroButtonLink: "/portfolio",
  heroVideoUrl: "https://html.aqlova.com/videos/cunnet/ca-video-2.mp4",
  heroServices: ["Branding", "Development", "Design", "Marketing", "Creative Design"],
  aboutText:
    "At Crescita, we don't just design websites or create campaigns—we craft purpose-driven digital journeys that inspire, connect, and transform. Our focus is on blending creativity with innovation to deliver.",
  aboutButtonText: "More about Us",
  aboutButtonLink: "/about-us",
  portfolioHeading: "Work",
  portfolioSubheading: "Featured",
  reviewCount: "India & international clients",
  testimonialHeading: "Technology that moves your business forward.",
  teamHeading: "Meet the\ntalented team",
  faqLabel: "Our Faq",
  faqHeading: "Have Questions",
  faqText: "Let us know how we can help.",
  faqButtonText: "Contact Me",
  faqButtonLink: "/contact-us",
  ctaEyebrow: "Have a project in mind?",
  ctaTitleLine1: "Let’s talk about",
  ctaTitleLine2: "your",
  ctaTitleHighlight: "project.",
  ctaCopy: "Share your idea with us. We’ll help you turn it into something real.",
  ctaButtonText: "Contact Us",
  ctaButtonLink: "/contact-us",
};

type PageTextKey = Exclude<keyof typeof DEFAULT_PAGE, "heroWords" | "heroServices">;

type PageDoc = Partial<Record<PageTextKey, string | null>> & {
  heroWords?: { word?: string | null }[] | null;
  heroServices?: { name?: string | null }[] | null;
  brandLogos?: { image?: MediaDoc }[] | null;
};

export const getDigitalStudioPage = cache(async () => {
  let doc: PageDoc = {};
  try {
    const payload = await getPayload({ config });
    doc = (await payload.findGlobal({ slug: "digital-studio-page", depth: 1 })) as unknown as PageDoc;
  } catch {
    // Database unreachable: render the built-in copy instead of failing the page.
  }

  const strings = (list: { [key: string]: string | null | undefined }[] | null | undefined, key: string, fallback: string[]) => {
    const found = (list ?? []).map((row) => row[key]?.trim()).filter((value): value is string => Boolean(value));
    return found.length > 0 ? found : fallback;
  };

  const uploaded = (doc.brandLogos ?? [])
    .map(({ image }): DigitalStudioBrand | null => {
      const src = mediaUrl(image);
      return src ? { src, alt: (image as { alt?: string | null }).alt?.trim() || "Client logo", width: 128, height: 40 } : null;
    })
    .filter((brand): brand is DigitalStudioBrand => brand !== null);

  return {
    heroPrefix: text(doc.heroPrefix, DEFAULT_PAGE.heroPrefix),
    heroWords: strings(doc.heroWords, "word", DEFAULT_PAGE.heroWords),
    heroSuffix: text(doc.heroSuffix, DEFAULT_PAGE.heroSuffix),
    heroIntro: text(doc.heroIntro, DEFAULT_PAGE.heroIntro),
    heroButtonText: text(doc.heroButtonText, DEFAULT_PAGE.heroButtonText),
    heroButtonLink: text(doc.heroButtonLink, DEFAULT_PAGE.heroButtonLink),
    heroVideoUrl: text(doc.heroVideoUrl, DEFAULT_PAGE.heroVideoUrl),
    heroServices: strings(doc.heroServices, "name", DEFAULT_PAGE.heroServices),
    aboutText: text(doc.aboutText, DEFAULT_PAGE.aboutText),
    aboutButtonText: text(doc.aboutButtonText, DEFAULT_PAGE.aboutButtonText),
    aboutButtonLink: text(doc.aboutButtonLink, DEFAULT_PAGE.aboutButtonLink),
    brands: uploaded.length > 0 ? uploaded : DEFAULT_BRANDS,
    portfolioHeading: text(doc.portfolioHeading, DEFAULT_PAGE.portfolioHeading),
    portfolioSubheading: text(doc.portfolioSubheading, DEFAULT_PAGE.portfolioSubheading),
    reviewCount: text(doc.reviewCount, DEFAULT_PAGE.reviewCount),
    testimonialHeading: text(doc.testimonialHeading, DEFAULT_PAGE.testimonialHeading),
    teamHeading: text(doc.teamHeading, DEFAULT_PAGE.teamHeading),
    faqLabel: text(doc.faqLabel, DEFAULT_PAGE.faqLabel),
    faqHeading: text(doc.faqHeading, DEFAULT_PAGE.faqHeading),
    faqText: text(doc.faqText, DEFAULT_PAGE.faqText),
    faqButtonText: text(doc.faqButtonText, DEFAULT_PAGE.faqButtonText),
    faqButtonLink: text(doc.faqButtonLink, DEFAULT_PAGE.faqButtonLink),
    ctaEyebrow: text(doc.ctaEyebrow, DEFAULT_PAGE.ctaEyebrow),
    ctaTitleLine1: text(doc.ctaTitleLine1, DEFAULT_PAGE.ctaTitleLine1),
    ctaTitleLine2: text(doc.ctaTitleLine2, DEFAULT_PAGE.ctaTitleLine2),
    ctaTitleHighlight: text(doc.ctaTitleHighlight, DEFAULT_PAGE.ctaTitleHighlight),
    ctaCopy: text(doc.ctaCopy, DEFAULT_PAGE.ctaCopy),
    ctaButtonText: text(doc.ctaButtonText, DEFAULT_PAGE.ctaButtonText),
    ctaButtonLink: text(doc.ctaButtonLink, DEFAULT_PAGE.ctaButtonLink),
  };
});

export type DigitalStudioPageData = Awaited<ReturnType<typeof getDigitalStudioPage>>;

/* -------------------------------------------------------- site settings */

const DEFAULT_SETTINGS = {
  headerButtonText: "Say Hello",
  headerButtonLink: "/contact-us",
  footerBigTitle: "Crescita Software",
  footerHeading: "Start Building\nYour Dream Project\nToday",
  footerButtonText: "Discover Now",
  footerButtonLink: "/contact-us",
  copyrightName: "Crescita Software LLP.",
  termsLink: "#",
  privacyLink: "#",
};

export type FooterLink = { label: string; url: string };

type SettingsDoc = Partial<Record<keyof typeof DEFAULT_SETTINGS, string | null>> & {
  quickLinks?: { label?: string | null; url?: string | null }[] | null;
  socialLinks?: { label?: string | null; url?: string | null }[] | null;
  offices?: { name?: string | null }[] | null;
};

const links = (rows: SettingsDoc["quickLinks"], fallback: FooterLink[]): FooterLink[] => {
  const found = (rows ?? [])
    .filter((row): row is { label: string; url?: string | null } => Boolean(row.label?.trim()))
    .map((row) => ({ label: row.label, url: row.url?.trim() || "#" }));
  return found.length > 0 ? found : fallback;
};

export const getSiteSettings = cache(async () => {
  let doc: SettingsDoc = {};
  try {
    const payload = await getPayload({ config });
    doc = (await payload.findGlobal({ slug: "site-settings", depth: 0 })) as unknown as SettingsDoc;
  } catch {
    // Database unreachable: use the built-in header and footer.
  }

  const offices = (doc.offices ?? []).map((row) => row.name?.trim()).filter((name): name is string => Boolean(name));

  return {
    headerButtonText: text(doc.headerButtonText, DEFAULT_SETTINGS.headerButtonText),
    headerButtonLink: text(doc.headerButtonLink, DEFAULT_SETTINGS.headerButtonLink),
    footerBigTitle: text(doc.footerBigTitle, DEFAULT_SETTINGS.footerBigTitle),
    footerHeading: text(doc.footerHeading, DEFAULT_SETTINGS.footerHeading),
    footerButtonText: text(doc.footerButtonText, DEFAULT_SETTINGS.footerButtonText),
    footerButtonLink: text(doc.footerButtonLink, DEFAULT_SETTINGS.footerButtonLink),
    quickLinks: links(doc.quickLinks, QUICK_LINKS.map(({ label, href }) => ({ label, url: href }))),
    socialLinks: links(doc.socialLinks, SOCIAL_LINKS.map((label) => ({ label, url: SOCIAL_URLS[label] ?? "#" }))),
    offices: offices.length > 0 ? offices : OFFICE_LOCATIONS,
    copyrightName: text(doc.copyrightName, DEFAULT_SETTINGS.copyrightName),
    termsLink: text(doc.termsLink, DEFAULT_SETTINGS.termsLink),
    privacyLink: text(doc.privacyLink, DEFAULT_SETTINGS.privacyLink),
  };
});

export type SiteSettingsData = Awaited<ReturnType<typeof getSiteSettings>>;

/* ---------------------------------------------------------- collections */

async function fetchOrdered(collection: "portfolio-items" | "team-members" | "testimonials", limit?: number) {
  try {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection,
      sort: "order",
      pagination: false,
      depth: 1,
      ...(limit ? { limit } : {}),
    });
    return docs as unknown as Record<string, unknown>[];
  } catch {
    return null;
  }
}

// The seven layout positions the page design uses; they repeat if there are more items.
const PORTFOLIO_LAYOUT = portfolioData.slice(4, 11).map((item) => ({ col: item.col ?? "", itemClass: item.itemClass ?? "" }));

export type DigitalStudioPortfolioItemData = {
  key: string;
  title: string;
  year: string;
  image: string;
  href: string;
  col: string;
  itemClass: string;
};

export async function getDigitalStudioPortfolio(): Promise<DigitalStudioPortfolioItemData[]> {
  const docs = await fetchOrdered("portfolio-items");
  const items = (docs ?? [])
    .map((doc, i): DigitalStudioPortfolioItemData | null => {
      const image = mediaUrl(doc.image as MediaDoc);
      if (!image) return null;
      const layout = PORTFOLIO_LAYOUT[i % PORTFOLIO_LAYOUT.length];
      return {
        key: `cms-${String(doc.id)}`,
        title: String(doc.title ?? ""),
        year: String(doc.year ?? ""),
        image,
        href: String(doc.link || "/portfolio"),
        ...layout,
      };
    })
    .filter((item): item is DigitalStudioPortfolioItemData => item !== null);
  if (items.length > 0) return items;

  return portfolioData.slice(4, 11).map((item) => ({
    key: `static-${item.id}`,
    title: item.title,
    year: item.year ?? "",
    image: item.image,
    href: `/portfolio-details/${item.id}`,
    col: item.col ?? "",
    itemClass: item.itemClass ?? "",
  }));
}

export type DigitalStudioTeamItemData = {
  id: number;
  name: string;
  role: string;
  image: string;
  href: string;
  delay?: number;
};

// About Us shows the first four people; the Team page shows everyone.
export async function getDigitalStudioTeam(limit?: number): Promise<DigitalStudioTeamItemData[]> {
  const docs = await fetchOrdered("team-members", limit);
  const items = (docs ?? [])
    .map((doc, i): DigitalStudioTeamItemData | null => {
      const image = mediaUrl(doc.image as MediaDoc);
      if (!image) return null;
      return {
        id: i + 1,
        name: String(doc.name ?? ""),
        role: String(doc.role ?? ""),
        image,
        href: String(doc.link || "/team"),
        delay: 0.3 + i * 0.1,
      };
    })
    .filter((item): item is DigitalStudioTeamItemData => item !== null);
  if (items.length > 0) return items;

  return teamData.slice(0, limit).map((member) => ({
    id: member.id,
    name: member.name,
    role: member.role,
    image: member.image,
    href: `/team-details/${member.id}`,
    delay: member.delay,
  }));
}

export type DigitalStudioTestimonialData = {
  id: number;
  platform: string;
  platformLogo: string;
  comment: string;
  name: string;
  designation: string;
};

// isSample is true while the built-in example reviews are shown, so the page can label them.
export async function getDigitalStudioTestimonials(): Promise<{ items: DigitalStudioTestimonialData[]; isSample: boolean }> {
  const docs = await fetchOrdered("testimonials");
  const items = (docs ?? []).map((doc, i) => ({
    id: i + 1,
    platform: String(doc.platform ?? ""),
    platformLogo: mediaUrl(doc.platformLogo as MediaDoc) ?? "",
    comment: String(doc.comment ?? ""),
    name: String(doc.name ?? ""),
    designation: String(doc.designation ?? ""),
  }));
  if (items.length > 0) return { items, isSample: false };

  return { items: digitalStudioTestimonials, isSample: true };
}
