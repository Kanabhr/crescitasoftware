import { revalidatePath } from "next/cache";
import type { GlobalConfig } from "payload";
import { globalAccess } from "../access/collectionAccess";
import { clientUserCanRead } from "../access/resources";

export const DigitalStudioPage: GlobalConfig = {
  slug: "digital-studio-page",
  label: "Digital Studio home page",
  admin: { hidden: ({ user }) => !clientUserCanRead(user, "digital-studio-page") },
  access: globalAccess("digital-studio-page"),
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidatePath("/digital-studio");
        revalidatePath("/dark/digital-studio");
        // The team heading below is shown on About Us.
        revalidatePath("/about-us");
        revalidatePath("/dark/about-us");
        return doc;
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Hero",
          fields: [
            {
              name: "heroPrefix",
              type: "textarea",
              required: true,
              defaultValue: "We\nBuild",
              admin: { description: "Text before the rotating word. Press Enter for a line break." },
            },
            {
              name: "heroWords",
              type: "array",
              minRows: 1,
              admin: { description: "Words that type in and out, one after another." },
              fields: [{ name: "word", type: "text", required: true }],
            },
            { name: "heroSuffix", type: "text", required: true, defaultValue: "Ideas" },
            {
              name: "heroIntro",
              type: "textarea",
              required: true,
              defaultValue: "We build websites, apps & campaigns that actually move the needle for growing brands.",
            },
            { name: "heroButtonText", type: "text", required: true, defaultValue: "Explore All Work" },
            { name: "heroButtonLink", type: "text", required: true, defaultValue: "/portfolio" },
            {
              name: "heroVideoUrl",
              type: "text",
              admin: { description: "Direct link to an .mp4 file. Leave empty to keep the current video." },
            },
            {
              name: "heroServices",
              type: "array",
              minRows: 1,
              admin: { description: "Service names listed under the hero video." },
              fields: [{ name: "name", type: "text", required: true }],
            },
          ],
        },
        {
          label: "About",
          fields: [
            {
              name: "aboutText",
              type: "textarea",
              required: true,
              defaultValue:
                "At Crescita, we don't just design websites or create campaigns—we craft purpose-driven digital journeys that inspire, connect, and transform. Our focus is on blending creativity with innovation to deliver.",
            },
            { name: "aboutButtonText", type: "text", required: true, defaultValue: "More about Us" },
            { name: "aboutButtonLink", type: "text", required: true, defaultValue: "/about-us" },
          ],
        },
        {
          label: "Brand logos",
          fields: [
            {
              name: "brandLogos",
              type: "array",
              minRows: 3,
              admin: {
                description: "Logos for the scrolling strip. Upload each once, because the list is repeated for a continuous loop.",
              },
              fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
            },
          ],
        },
        {
          label: "Portfolio",
          fields: [
            {
              name: "portfolioHeading",
              type: "text",
              required: true,
              defaultValue: "Work",
              admin: { description: "Word shown after \"Our\" in the big heading. The projects themselves are managed under Portfolio items." },
            },
            { name: "portfolioSubheading", type: "text", required: true, defaultValue: "Featured" },
          ],
        },
        {
          label: "Testimonials and team",
          fields: [
            // No longer shown on the page. Kept because the database column is required.
            { name: "reviewRating", type: "text", required: true, defaultValue: "4.8", admin: { hidden: true } },
            { name: "reviewCount", label: "Line above the heading", type: "text", required: true, defaultValue: "India & international clients" },
            {
              name: "testimonialHeading",
              type: "textarea",
              required: true,
              defaultValue: "Technology that moves your business forward.",
              admin: { description: "Press Enter for a line break." },
            },
            // No longer shown on any page. Kept because the database column is required.
            { name: "teamLabel", type: "text", required: true, defaultValue: "Our achievements", admin: { hidden: true } },
            {
              name: "teamHeading",
              label: "Team heading (shown on the About Us page)",
              type: "textarea",
              required: true,
              defaultValue: "Meet the\ntalented team",
              admin: { description: "Press Enter for a line break. People are managed under Team members." },
            },
          ],
        },
        {
          label: "FAQ heading",
          fields: [
            { name: "faqLabel", type: "text", required: true, defaultValue: "Our Faq" },
            { name: "faqHeading", type: "text", required: true, defaultValue: "Have Questions" },
            { name: "faqText", type: "text", required: true, defaultValue: "Let us know how we can help." },
            { name: "faqButtonText", type: "text", required: true, defaultValue: "Contact Me" },
            { name: "faqButtonLink", type: "text", required: true, defaultValue: "/contact-us" },
          ],
        },
        {
          label: "Call to action",
          fields: [
            { name: "ctaEyebrow", type: "text", required: true, defaultValue: "Have a project in mind?" },
            { name: "ctaTitleLine1", type: "text", required: true, defaultValue: "Let’s talk about" },
            { name: "ctaTitleLine2", type: "text", required: true, defaultValue: "your" },
            { name: "ctaTitleHighlight", type: "text", required: true, defaultValue: "project." },
            {
              name: "ctaCopy",
              type: "text",
              required: true,
              defaultValue: "Share your idea with us. We’ll help you turn it into something real.",
            },
            { name: "ctaButtonText", type: "text", required: true, defaultValue: "Contact Us" },
            { name: "ctaButtonLink", type: "text", required: true, defaultValue: "/contact-us" },
          ],
        },
      ],
    },
  ],
};
