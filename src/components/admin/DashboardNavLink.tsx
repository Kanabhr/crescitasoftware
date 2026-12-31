"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const DashboardNavLink = () => {
    const isActive = usePathname() === "/admin";

    return (
        <Link className={`nav__link crescita-dashboard-nav-link${isActive ? " crescita-nav-active" : ""}`} href="/admin" id="nav-dashboard">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M3.5 10.5 12 3.75l8.5 6.75v9.25a.75.75 0 0 1-.75.75h-5.5v-6h-4.5v6h-5.5a.75.75 0 0 1-.75-.75V10.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
            <span className="nav__link-label">Dashboard</span>
        </Link>
    );
};

export default DashboardNavLink;
