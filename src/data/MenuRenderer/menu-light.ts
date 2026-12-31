import { MenuItem } from "@/types/menu-dt";
import { crescitaServices } from "@/data/crescita-services";

export const lightMenu: MenuItem[] = [
    { id: 1, type: "dropdown", label: "Home", href: "/dark/digital-studio" },
    {
        id: 2,
        type: "dropdown",
        label: "About Us",
        href: "/dark/about-us",
        intro: "Get to know the people and the thinking behind Crescita.",
        links: [
            { label: "Mission and values", href: "/dark/about-us#mission", description: "What we stand for" },
            { label: "What we do", href: "/dark/about-us#services", description: "Our main services" },
            { label: "Why Crescita", href: "/dark/about-us#why-us", description: "What working with us is like" },
            { label: "Who we help", href: "/dark/about-us#who-we-help", description: "The businesses we build for" },
            { label: "Our founder", href: "/dark/about-us#founder", description: "A note from the top" },
            { label: "Our team", href: "/dark/about-us#team", description: "The people on your project" },
        ],
    },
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
