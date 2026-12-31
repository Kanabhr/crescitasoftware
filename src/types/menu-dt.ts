export interface MenuLink {
    label: string;
    href: string;
    // short line under the label, shown in the header panel only
    description?: string;
}

export interface MenuColumn {
    title: string;
    links: MenuLink[];
}

export interface MenuItem {
    id: number;
    type: "mega" | "dropdown";
    label: string;
    href: string;
    // `columns` exists only for "mega" type, optional otherwise
    columns?: MenuColumn[];
    // `links` exists only for "dropdown" type, optional otherwise
    links?: MenuLink[];
    // text for the coloured side panel of a "dropdown", optional
    intro?: string;
}