import path from "node:path";
import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { isSuperAdminUser } from "@/access/routeAuth";
import portfolioData from "@/data/portfolio-data";
import { teamData } from "@/data/team-data";
import { digitalStudioTestimonials } from "@/data/testimonial-data";
import { OFFICE_LOCATIONS, QUICK_LINKS, SOCIAL_LINKS } from "@/data/footer-data";

const file = (rel: string) => path.join(process.cwd(), "public", rel.replace(/^\//, ""));

const BRAND_LOGOS = ["logo.png", "logo-2.png", "logo-3.png", "logo-4.png", "logo-5.png", "logo-6.png"].map((name) => `assets/img/brand/${name}`);

// Development only: copies the current built-in Digital Studio content into the admin as starting content.
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Disabled" }, { status: 404 });
  }
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) {
    return NextResponse.json({ error: "Log in at /admin first" }, { status: 401 });
  }
  if (!(await isSuperAdminUser(payload, user))) {
    return NextResponse.json({ error: "Super admin access required" }, { status: 403 });
  }

  const existing = await payload.count({ collection: "portfolio-items" });
  if (existing.totalDocs > 0) {
    return NextResponse.json({ message: "Already seeded", count: existing.totalDocs });
  }

  // Each image file is uploaded once, even if several rows use it.
  const uploaded = new Map<string, number | string>();
  const upload = async (rel: string, alt: string) => {
    const cached = uploaded.get(rel);
    if (cached !== undefined) return cached;
    const doc = await payload.create({ collection: "media", data: { alt }, filePath: file(rel) });
    uploaded.set(rel, doc.id);
    return doc.id;
  };

  try {
    const portfolio = portfolioData.slice(4, 11);
    for (const [i, item] of portfolio.entries()) {
      await payload.create({
        collection: "portfolio-items",
        data: {
          title: item.title,
          year: item.year ?? String(new Date().getFullYear()),
          image: await upload(item.image, item.title),
          link: "/portfolio",
          order: i,
        },
      });
    }

    for (const [i, member] of teamData.slice(0, 4).entries()) {
      await payload.create({
        collection: "team-members",
        data: {
          name: member.name,
          role: member.role,
          image: await upload(member.image, member.name),
          link: "/team",
          order: i,
        },
      });
    }

    for (const [i, item] of digitalStudioTestimonials.entries()) {
      await payload.create({
        collection: "testimonials",
        data: {
          name: item.name,
          designation: item.designation,
          comment: item.comment,
          platform: item.platform,
          order: i,
        },
      });
    }

    const brandLogos: { image: number | string }[] = [];
    for (const [i, rel] of BRAND_LOGOS.entries()) brandLogos.push({ image: await upload(rel, `Brand logo ${i + 1}`) });

    await payload.updateGlobal({
      slug: "digital-studio-page",
      data: {
        heroWords: ["Bold", "Brave", "Iconic"].map((word) => ({ word })),
        heroServices: ["Branding", "Development", "Design", "Marketing", "Creative Design"].map((name) => ({ name })),
        heroVideoUrl: "https://html.aqlova.com/videos/cunnet/ca-video-2.mp4",
        brandLogos,
      },
    });

    await payload.updateGlobal({
      slug: "site-settings",
      data: {
        quickLinks: QUICK_LINKS.map((label) => ({ label, url: "#" })),
        socialLinks: SOCIAL_LINKS.map((label) => ({ label, url: "#" })),
        offices: OFFICE_LOCATIONS.map((name) => ({ name })),
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Seeding failed" }, { status: 500 });
  }

  return NextResponse.json({
    created: { portfolioItems: 7, teamMembers: 4, testimonials: digitalStudioTestimonials.length, brandLogos: BRAND_LOGOS.length },
  });
}
