"use client";

import React, { useState } from "react";
import {
    motion,
    useTransform,
    AnimatePresence,
    useMotionValue,
    useSpring,
} from "framer-motion";
import Link from "next/link";
import { Linkedin } from "lucide-react";

// Founders without a LinkedIn profile render as a plain avatar instead of a dead link.
const LinkOrSpan = ({ href, children }: { href?: string; children: React.ReactNode }) =>
    href ? (
        <Link href={href} target="_blank" rel="noopener noreferrer" className="block relative cursor-pointer group shrink-0">
            {children}
        </Link>
    ) : (
        <span className="block relative group shrink-0">{children}</span>
    );

export const AnimatedTooltip = ({
    items,
}: {
    items: {
        id: number;
        name: string;
        designation: string;
        image: string;
        link?: string;
    }[];
}) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const springConfig = { stiffness: 100, damping: 15 };
    const x = useMotionValue(0);

    const rotate = useSpring(
        useTransform(x, [-100, 100], [-45, 45]),
        springConfig
    );
    const translateX = useSpring(
        useTransform(x, [-100, 100], [-50, 50]),
        springConfig
    );

    const handleMouseMove = (event: any) => {
        const halfWidth = event.target.offsetWidth / 2;
        x.set(event.nativeEvent.offsetX - halfWidth);
    };

    return (
        // On mobile the photos share the full row width: each is 1/(n - (n-1)*overlap) of it,
        // overlapping its neighbour by a quarter, so the row always ends at the text's right edge.
        <div
            className="flex flex-row items-center justify-start w-full"
            style={{
                "--avatar": `calc(100% / ${items.length - (items.length - 1) * 0.25})`,
                "--overlap": `calc(-0.25 * 100% / ${items.length - (items.length - 1) * 0.25})`,
            } as React.CSSProperties}
        >
            {items.map((item, idx) => (
                <div
                    className="group relative w-[var(--avatar)] mr-[var(--overlap)] md:w-auto md:-mr-8 last:mr-0 transition-all duration-300 ease-in-out shrink-0"
                    style={{ zIndex: hoveredIndex === item.id ? 100 : items.length - idx }}
                    key={item.name}
                    onMouseEnter={() => setHoveredIndex(item.id)}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <AnimatePresence>
                        {hoveredIndex === item.id && (
                            <motion.div
                                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: {
                                        type: "spring",
                                        stiffness: 260,
                                        damping: 10,
                                    },
                                }}
                                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                                style={{
                                    translateX: translateX,
                                    rotate: rotate,
                                    whiteSpace: "nowrap",
                                }}
                                className="absolute -top-24 md:-top-32 left-1/2 flex -translate-x-1/2 flex-col items-center justify-center rounded-xl bg-black px-6 py-3 text-sm shadow-2xl border border-white/10 z-50"
                            >
                                <div className="absolute inset-x-10 -bottom-px z-30 h-px w-[20%] bg-gradient-to-r from-transparent via-[#00eef9] to-transparent" />
                                <div className="absolute -bottom-px left-10 z-30 h-px w-[40%] bg-gradient-to-r from-transparent via-sky-500 to-transparent" />
                                <div className="relative z-30 text-lg font-bold text-white flex items-center gap-2">
                                    {item.name}
                                </div>
                                <div className="text-sm font-medium text-zinc-400">{item.designation}</div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <LinkOrSpan href={item.link}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            onMouseMove={handleMouseMove}
                            src={item.image}
                            alt={item.name}
                            // UPDATED: Added aspect-square and shrink-0 to guarantee circle
                            className="relative !m-0 w-full h-auto md:w-32 md:h-32 rounded-full border-4 md:border-[6px] border-[#050505] object-cover object-top !p-0 transition duration-500 group-hover:scale-105 group-hover:border-[#00eef9] shadow-[0_15px_35px_rgba(0,0,0,0.8)] shrink-0 aspect-square"
                        />

                        {/* --- LINKEDIN ICON OVERLAY (ANIMATED) --- */}
                        {item.link && <div className="absolute bottom-1 right-1 md:bottom-2 md:right-2 p-2.5 rounded-full bg-[#00eef9] border border-white/20 shadow-lg z-20 
              opacity-0 scale-75 translate-y-2 
              group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 
              transition-all duration-300 ease-out">
                            <Linkedin className="w-5 h-5 text-black" />
                        </div>}
                    </LinkOrSpan>
                </div>
            ))}
        </div>
    );
};