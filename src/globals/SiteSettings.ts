import { revalidatePath } from "next/cache";
import type { GlobalConfig } from "payload";
import { globalAccess } from "../access/collectionAccess";
import { clientUserCanRead } from "../access/resources";

// The Digital Studio header and footer read these settings, on the light and dark routes.
const SETTINGS_PATHS = ["/digital-studio", "/dark/digital-studio"];

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site settings (header and footer)",
  admin: { hidden: ({ user }) => !clientUserCanRead(user, "site-settings") },
  access: globalAccess("site-settings"),
  hooks: {
    afterChange: [
      ({ doc }) => {
        for (const path of SETTINGS_PATHS) revalidatePath(path);
        return doc;
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Header",
          fields: [
            { name: "headerButtonText", type: "text", required: true, defaultValue: "Say Hello" },
            { name: "headerButtonLink", type: "text", required: true, defaultValue: "/contact-us" },
          ],
        },
        {
          label: "Footer",
          fields: [
            { name: "footerBigTitle", type: "text", required: true, defaultValue: "Crescita Software" },
            {
              name: "footerHeading",
              type: "textarea",
              required: true,
              defaultValue: "Start Building\nYour Dream Project\nToday",
              admin: { description: "Press Enter for a line break." },
            },
            { name: "footerButtonText", type: "text", required: true, defaultValue: "Discover Now" },
            { name: "footerButtonLink", type: "text", required: true, defaultValue: "/contact-us" },
            {
              name: "quickLinks",
              type: "array",
              admin: { description: "Leave empty to keep the current links." },
              fields: [
                { name: "label", type: "text", required: true },
                { name: "url", type: "text", required: true, defaultValue: "/" },
              ],
            },
            {
              name: "socialLinks",
              type: "array",
              admin: { description: "Leave empty to keep the current list." },
              fields: [
                { name: "label", type: "text", required: true },
                { name: "url", type: "text", required: true, defaultValue: "https://" },
              ],
            },
            {
              name: "offices",
              type: "array",
              admin: { description: "Leave empty to keep the current list." },
              fields: [{ name: "name", type: "text", required: true }],
            },
            { name: "copyrightName", type: "text", required: true, defaultValue: "Crescita Software LLP." },
            { name: "termsLink", type: "text", required: true, defaultValue: "#" },
            { name: "privacyLink", type: "text", required: true, defaultValue: "#" },
          ],
        },
      ],
    },
  ],
};
