import { revalidatePath } from "next/cache";
import type { CollectionConfig } from "payload";
import { collectionAccess } from "../access/collectionAccess";
import { clientUserCanRead } from "../access/resources";

const TEAM_PATHS = ["/about-us", "/dark/about-us", "/team", "/dark/team"];

const revalidateTeamPages = () => {
  for (const path of TEAM_PATHS) revalidatePath(path);
};

export const TeamMembers: CollectionConfig = {
  slug: "team-members",
  labels: { singular: "Team member", plural: "Team members" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "role", "order"],
    description: "People shown on the Team page. The first 4 by order also appear on the About Us page.",
    hidden: ({ user }) => !clientUserCanRead(user, "team-members"),
  },
  access: collectionAccess("team-members"),
  defaultSort: "order",
  hooks: {
    afterChange: [({ doc }) => { revalidateTeamPages(); return doc; }],
    afterDelete: [({ doc }) => { revalidateTeamPages(); return doc; }],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", required: true },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: { description: "Portrait, about 408 x 419." },
    },
    {
      name: "link",
      type: "text",
      required: true,
      defaultValue: "/team",
      admin: { description: "Page the card opens. Individual profile pages are not managed here yet, so use /team or an existing path." },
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
