import { revalidatePath } from "next/cache";
import type { CollectionConfig } from "payload";
import { collectionAccess } from "../access/collectionAccess";
import { clientUserCanRead } from "../access/resources";

const TESTIMONIAL_PATHS = ["/digital-studio", "/dark/digital-studio"];

const revalidateTestimonialPages = () => {
  for (const path of TESTIMONIAL_PATHS) revalidatePath(path);
};

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  labels: { singular: "Testimonial", plural: "Testimonials" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "platform", "order"],
    description: "Real client reviews for the slider on the Digital Studio page. Sample reviews, labelled as samples, are shown until the first one is added.",
    hidden: ({ user }) => !clientUserCanRead(user, "testimonials"),
  },
  access: collectionAccess("testimonials"),
  defaultSort: "order",
  hooks: {
    afterChange: [({ doc }) => { revalidateTestimonialPages(); return doc; }],
    afterDelete: [({ doc }) => { revalidateTestimonialPages(); return doc; }],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "designation", type: "text", required: true },
    { name: "comment", type: "textarea", required: true },
    { name: "platform", type: "text", required: true, admin: { description: "Where the review was posted, for example Clutch." } },
    {
      name: "platformLogo",
      type: "upload",
      relationTo: "media",
      admin: { description: "Optional logo, about 163 x 31. Leave empty to show the Crescita Software name." },
    },
    {
      name: "order",
      type: "number",
      required: true,
      defaultValue: 0,
      admin: { description: "Lower numbers appear first." },
    },
  ],
};
