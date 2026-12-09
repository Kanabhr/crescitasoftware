import { revalidatePath } from "next/cache";
import type { CollectionConfig } from "payload";
import { collectionAccess } from "../access/collectionAccess";
import { clientUserCanRead } from "../access/resources";

const PORTFOLIO_PATHS = ["/digital-studio", "/dark/digital-studio"];

const revalidatePortfolioPages = () => {
  for (const path of PORTFOLIO_PATHS) revalidatePath(path);
};

export const PortfolioItems: CollectionConfig = {
  slug: "portfolio-items",
  labels: { singular: "Portfolio item", plural: "Portfolio items" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "year", "order"],
    description: "Projects shown in the Our Work section of the Digital Studio page. The layout positions repeat every 7 items.",
    hidden: ({ user }) => !clientUserCanRead(user, "portfolio-items"),
  },
  access: collectionAccess("portfolio-items"),
  defaultSort: "order",
  hooks: {
    afterChange: [({ doc }) => { revalidatePortfolioPages(); return doc; }],
    afterDelete: [({ doc }) => { revalidatePortfolioPages(); return doc; }],
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "year", type: "text", required: true, defaultValue: String(new Date().getFullYear()) },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: { description: "Tall image, about 1106 x 1264." },
    },
    {
      name: "link",
      type: "text",
      required: true,
      defaultValue: "/portfolio",
      admin: { description: "Page the item opens. Detail pages are not managed here yet, so use /portfolio or an existing path." },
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
