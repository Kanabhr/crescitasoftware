"use client";
import { useHeaderMenu } from "@/hooks/useHeaderMenu";
import { NotchIcon } from "@/svg/NotchIcon";
import Link from "next/link";

export default function HeaderMenu() {
    // Retrieves the dynamically selected header menu (light or dark) from custom hook
    const menu = useHeaderMenu();

    return (
        <ul>
            {menu.map((item) => {
                const hasDropdown = item.type === "mega"
                    ? Boolean(item.columns?.length)
                    : Boolean(item.links?.length);

                return <li key={item.label} className={hasDropdown ? "has-dropdown" : undefined}>
                    <Link href={item.href}>{item.label}</Link>
                    {item.type === "mega" && hasDropdown && (
                        <div className="tp-submenu submenu tp-megamenu">
                            <div className="row">
                                {item.columns?.map((col, index) => (
                                    <div className="col-xl-4" key={index}>
                                        <div className="tp-megamenu-box">
                                            <div className="tp-megamenu-title-wrap">
                                                <span className="tp-megamenu-title">{col.title}</span>
                                            </div>
                                            <ul>
                                                {col.links.map((link) => (
                                                    <li key={link.href}>
                                                        <Link href={link.href}>{link.label}</Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {item.type === "dropdown" && hasDropdown && item.intro && (
                        <div className="tp-submenu submenu cr-about-menu">
                            <div className="cr-about-menu-intro">
                                <p>{item.intro}</p>
                                <NotchIcon />
                            </div>
                            <ul>
                                {item.links?.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href}>
                                            {link.label}
                                            <span>{link.description}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {item.type === "dropdown" && hasDropdown && !item.intro && (
                        <ul className="tp-submenu submenu">
                            {item.links?.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </li>;
            })}
        </ul>
    );
}
