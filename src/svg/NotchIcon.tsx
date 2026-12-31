import type { CSSProperties } from "react";

export const NOTCH_PATH = "M0 14 14 0H40V40L26 26V14Z";

type NotchProps = {
    x?: number;
    y?: number;
    size?: number;
    className?: string;
    style?: CSSProperties;
};

/** The arrow from the Crescita logo. Works on its own or nested inside another svg. */
export const NotchIcon = ({ x, y, size, className, style }: NotchProps) => (
    <svg x={x} y={y} width={size} height={size} className={className} style={style} viewBox="0 0 40 40" aria-hidden="true">
        <path d={NOTCH_PATH} fill="currentColor" />
    </svg>
);
