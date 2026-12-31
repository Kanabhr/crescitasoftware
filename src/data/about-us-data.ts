// All wording for the About Us page. The text is a draft until the business approves it.

export const aboutHero = {
    title: "Crescita is Italian for growth. We build the digital side of it.",
    text: "We build websites, apps and campaigns that move the needle for growing brands.",
};

export const aboutMission = {
    mission: "To give growing businesses websites, apps and campaigns that earn their place, and that their own team can actually use.",
    vision: "A market where a ten-person company has digital tools as good as a thousand-person one.",
    values: [
        { title: "Plain talk", text: "We explain choices in everyday language, including when the answer is no." },
        { title: "Ownership", text: "If we built it and it breaks, it is ours to fix." },
        { title: "Care in the details", text: "Speed, accessibility and tidy code matter even when nobody asks." },
        { title: "The long view", text: "We choose tools you can still maintain years from now." },
    ],
};

export const aboutServices = [
    { title: "Websites", text: "Company sites, landing pages and online stores that load fast.", href: "/service" },
    { title: "Mobile apps", text: "Android and iOS apps, from first sketch to store listing.", href: "/service" },
    { title: "Branding and design", text: "Logos, visual identity and interface design that fit together.", href: "/service" },
    { title: "Digital marketing", text: "Campaigns and search work that bring the right visitors.", href: "/service" },
];

export const aboutReasons = [
    { title: "One team, start to finish", text: "Strategy, design, development and launch sit together, so nothing gets lost between agencies." },
    { title: "Built around how you work", text: "We learn your daily process first, then design the software to fit it. Not the other way round." },
    { title: "You see progress early", text: "You get working previews along the way, so changes happen while they are still easy to make." },
    { title: "Here after launch", text: "We fix, update and improve what we built, and you always know who to call." },
];

// Each arrow is [x, y, size, colour] on a 400 x 400 canvas.
export type NotchTuple = [number, number, number, string];

const SKY = "#a9ccfb";
const MID = "#3b8bf5";
const BLUE = "#0058cc";
const WHITE = "#ffffff";

const arrowGrid: NotchTuple[] = Array.from({ length: 25 }, (_, i) => {
    const x = i % 5;
    const y = Math.floor(i / 5);
    const colour = x + y === 4 ? WHITE : x + y > 4 ? MID : "#1c3a5e";
    return [24 + x * 72, 24 + y * 72, 58, colour];
});

export type AudienceItem = {
    name: string;
    title: string;
    situation: string;
    solution: string;
    arrows: NotchTuple[];
};

export const aboutAudiences: AudienceItem[] = [
    {
        name: "Startups",
        title: "Get a first version in front of real customers",
        situation: "You have an idea and a deadline, and every month of building costs money.",
        solution: "A focused first version, a clear brand and a site that explains it all.",
        arrows: [[40, 290, 60, SKY], [120, 40, 240, MID]],
    },
    {
        name: "Local businesses",
        title: "Be easy to find and easy to contact",
        situation: "Customers find you by word of mouth, but your website is old or missing.",
        solution: "A quick, modern website, local search set-up and simple enquiry forms.",
        arrows: [[30, 270, 100, WHITE], [150, 150, 100, SKY], [270, 30, 100, MID]],
    },
    {
        name: "Growing companies",
        title: "Replace the spreadsheets that hold you back",
        situation: "Work lives in chats, sheets and people’s heads, and it is starting to slip.",
        solution: "Internal tools and dashboards that connect the systems you already use.",
        arrows: arrowGrid,
    },
    {
        name: "Online stores",
        title: "Turn more visitors into repeat buyers",
        situation: "Traffic is coming in, but carts are abandoned and updates take too long.",
        solution: "A faster store, a simpler checkout and campaigns that bring people back.",
        arrows: [[40, 40, 150, MID], [210, 40, 150, SKY], [40, 210, 150, WHITE], [210, 210, 150, BLUE]],
    },
];

export const aboutFounder: { name: string; role: string; photo?: string; note: string[] } = {
    name: "Ritik",
    role: "Founder, Crescita Software LLP",
    // Add a portrait here, for example "/assets/img/about/founder.jpg" (about 500 x 600).
    photo: undefined,
    note: [
        "Most businesses that come to us do not need more technology. They need the right piece of it, working properly, with someone to call when it does not.",
        "That is what we set up Crescita to do. We start with your business, build what helps it grow, and stay around afterwards.",
    ],
};

const logo = (file: string, alt: string) => ({ src: `/assets/img/brand/new/${file}-white.png`, alt });

export const aboutClients = [
    logo("y-med", "Y-Med"),
    logo("panzer-it", "Panzer IT"),
    logo("nutri-buddy", "Nutri Buddy"),
    logo("navya-class", "Navya Class"),
    logo("mindward", "Mindward"),
    logo("kookies-coco-bark", "Kookies Coco Bark"),
    logo("bharat-biomer", "Bharat Biomer"),
    logo("beyond-body", "Beyond Body"),
];
