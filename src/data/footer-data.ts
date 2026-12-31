import { FooterSectionDT } from "@/types/custom-dt";

export const QUICK_LINKS = [
    { label: "About", href: "/dark/about-us" },
    { label: "Contact", href: "/dark/contact-us" },
    { label: "Blog", href: "/dark/blog" },
    { label: "Career", href: "/dark/career" },
    { label: "Services", href: "/dark/services" },
];

export const SOCIAL_LINKS = [
    "Dribbble",
    "Instagram",
    "YouTube",
];

export const SOCIAL_URLS: Record<string, string> = {
    Instagram: "https://www.instagram.com/crescitasoftware/",
    YouTube: "https://www.youtube.com/@crescita-software",
    Dribbble: "https://dribbble.com/crescita-software",
};

export const OFFICE_LOCATIONS = [
    "India",
];

//shop footer section data
export const footerMenuData: FooterSectionDT[] = [
    {
        id: 1,
        title: "STORE",
        delay: ".3",
        links: [
            { label: "Home", href: "#" },
            { label: "About", href: "#" },
            { label: "Journal", href: "#" },
            { label: "Contact", href: "#" },
        ],
    },
    {
        id: 2,
        title: "SHOP",
        delay: ".5",
        links: [
            { label: "All", href: "#" },
            { label: "Lookbook", href: "#" },
            { label: "Collections", href: "#" },
            { label: "Featured", href: "#" },
        ],
    },
    {
        id: 3,
        title: "COLLECTIONS",
        delay: ".7",
        links: [
            { label: "Decors", href: "#" },
            { label: "Furnitures", href: "#" },
            { label: "Ceramic", href: "#" },
            { label: "Lamps", href: "#" },
        ],
    },
    {
        id: 4,
        title: "HELP",
        delay: ".9",
        links: [
            { label: "Contact", href: "#" },
            { label: "Login & Account", href: "#" },
            { label: "Privacy Policy", href: "#" },
            { label: "Refund policy", href: "#" },
        ],
    },
];
