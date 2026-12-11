import React, { useEffect, useRef, useState } from "react";
import { Container } from "@mui/material";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

interface Stat {
    value: number;
    suffix: string;
    label: string;
    Icon: React.ElementType;
}

const stats: Stat[] = [
    { value: 12, suffix: "👑", label: "Pet Brands", Icon: StorefrontOutlinedIcon },
    { value: 8, suffix: "🤝", label: "Years of Experience", Icon: WorkspacePremiumOutlinedIcon },
    { value: 55, suffix: "+", label: "Products", Icon: Inventory2OutlinedIcon },
    { value: 657, suffix: "+", label: "Happy Pet owners", Icon: FavoriteBorderIcon },
];

/** Counts from 0 up to `target` once `start` becomes true */
function useCountUp(target: number, start: boolean, duration = 1600) {
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!start) return undefined;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setValue(target);
            return undefined;
        }

        let raf = 0;
        const t0 = performance.now();
        const tick = (now: number) => {
            const progress = Math.min((now - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out
            setValue(Math.round(target * eased));
            if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [target, start, duration]);

    return value;
}

function StatItem({ stat, start }: { stat: Stat; start: boolean }) {
    const count = useCountUp(stat.value, start);
    const { Icon } = stat;

    return (
        <div
            className="stat-item"
            aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
        >
            <span className="stat-icon" aria-hidden="true">
                <Icon fontSize="medium" />
            </span>
            <div className="stat-num" aria-hidden="true">
                {count}
                {stat.suffix}
            </div>
            <div className="stat-label" aria-hidden="true">
                {stat.label}
            </div>
        </div>
    );
}

export default function Statistics() {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    // Start the count-up when the section scrolls into view
    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="stats-section" ref={ref}>
            <Container>
                <div className="stats-grid">
                    {stats.map((stat) => (
                        <StatItem key={stat.label} stat={stat} start={inView} />
                    ))}
                </div>
            </Container>
        </section>
    );
}