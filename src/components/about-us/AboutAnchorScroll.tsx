"use client";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useEffect } from "react";

const HEADER_OFFSET = 40;

function scrollToHash(hash: string, smooth: boolean) {
    const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (!target) return false;

    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(target, smooth, `top ${HEADER_OFFSET}px`);
    else target.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    return true;
}

/** Page content is moved by GSAP ScrollSmoother, so "#section" links need its own scroll method. */
const AboutAnchorScroll = () => {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            const link = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
            if (!link || link.pathname !== window.location.pathname || !scrollToHash(link.hash, true)) return;
            e.preventDefault();
            window.history.pushState(null, "", link.hash);
        };
        const onHistory = () => { scrollToHash(window.location.hash, false); };

        // Capture phase, so this runs before the Next.js link handler
        window.addEventListener("click", onClick, true);
        window.addEventListener("popstate", onHistory);
        // Arriving from another page: wait for ScrollSmoother and the layout to be ready
        const timer = window.setTimeout(onHistory, 400);

        return () => {
            window.removeEventListener("click", onClick, true);
            window.removeEventListener("popstate", onHistory);
            window.clearTimeout(timer);
        };
    }, []);

    return null;
};

export default AboutAnchorScroll;
