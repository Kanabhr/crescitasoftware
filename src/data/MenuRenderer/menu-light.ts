import { MenuItem } from "@/types/menu-dt";
import { crescitaServices } from "@/data/crescita-services";

export const lightMenu: MenuItem[] = [
    { id: 1, type: "dropdown", label: "Home", href: "/dark/digital-studio" },
    { id: 2, type: "dropdown", label: "About Us", href: "/dark/about-us" },
    {
        id: 3,
        type: "dropdown",
        label: "Services",
        href: "/dark/services",
        links: [
            { label: "All services", href: "/dark/services" },
            ...crescitaServices.map(({ title, slug }) => ({ label: title, href: `/dark/service-details/${slug}` })),
        ],
    },
    { id: 4, type: "dropdown", label: "Blog", href: "/dark/blog" },
    { id: 5, type: "dropdown", label: "Contact Us", href: "/dark/contact-us" },
];
