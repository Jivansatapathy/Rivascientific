"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface MegaMenuItem {
    title: string;
    icon: string;
    link: string;
    color?: string;
}

interface MegaMenuLayoutProps {
    title: string;
    items: MegaMenuItem[];
    sideImage?: string;
    ratingImg?: string;
    ratingText?: string;
    ctaLabel?: string;
    ctaLink?: string;
}

export default function MegaMenu({
    title,
    items,
    sideImage = "/assets/recruitment.jpg", // Changed to local image
    ratingImg = "/assets/servicepage/tustipoilot_rating.png", // Changed to local image
    ctaLabel = "Contact Us",
    ctaLink = "/contact", // Updated to actual contact link
}: MegaMenuLayoutProps) {
    const menuRef = useRef<HTMLDivElement | null>(null);
    const triggerRef = useRef<HTMLAnchorElement | null>(null);

    const DROPDOWN_WIDTH = 900;
    const PADDING = 12;

    const [style, setStyle] = useState<React.CSSProperties>({
        position: "fixed",
        top: "100px",
        left: "50%",
        transform: "translateX(-50%)",
        width: `${DROPDOWN_WIDTH}px`,
        zIndex: 9999,
    });

    const midpoint = Math.ceil((items?.length || 0) / 2);
    const groupedItems = [items?.slice(0, midpoint) || [], items?.slice(midpoint) || []];

    useEffect(() => {
        const updatePosition = () => {
            if (!triggerRef.current || !menuRef.current) return;

            const triggerRect = triggerRef.current.getBoundingClientRect();
            const vw = window.innerWidth;
            const vh = window.innerHeight;

            const centerX = triggerRect.left + triggerRect.width / 2;
            let leftPx = centerX - DROPDOWN_WIDTH / 2;
            let rightPx: number | null = null;
            let transform = "translateX(-50%)";

            if (leftPx < PADDING) {
                leftPx = PADDING;
                transform = "none";
            }

            if (leftPx + DROPDOWN_WIDTH + PADDING > vw) {
                rightPx = PADDING;
                transform = "none";
            }

            const preferredTop = triggerRect.bottom + 8;
            const dropdownHeight = menuRef.current.offsetHeight || 400;
            let topPx = preferredTop;
            if (preferredTop + dropdownHeight + PADDING > vh) {
                const aboveTop = triggerRect.top - dropdownHeight - 8;
                if (aboveTop >= PADDING) {
                    topPx = aboveTop;
                } else {
                    topPx = Math.max(PADDING, vh - dropdownHeight - PADDING);
                }
            }

            const newStyle: React.CSSProperties = {
                position: "fixed",
                top: `${Math.round(topPx)}px`,
                width: `${DROPDOWN_WIDTH}px`,
                zIndex: 9999,
                ...(rightPx !== null ? { right: `${Math.round(rightPx)}px`, left: "auto" } : { left: `${Math.round(centerX)}px` }),
                transform,
                willChange: "transform, top, left",
            };

            setStyle(newStyle);
        };

        updatePosition();
        const t = setTimeout(updatePosition, 40);

        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, { passive: true });

        const ro = new ResizeObserver(() => updatePosition());
        if (menuRef.current) ro.observe(menuRef.current);
        if (triggerRef.current) ro.observe(triggerRef.current);

        return () => {
            clearTimeout(t);
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition);
            ro.disconnect();
        };
    }, [DROPDOWN_WIDTH, PADDING, items]);

    return (
        <div className="relative group">
            {/* Trigger */}
            <a
                ref={triggerRef}
                href="#"
                className="flex items-center gap-1 hover:text-[var(--color-primary)] transition text-medium text-text font-medium"
            >
                {title}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-4 h-4 mt-[2px] transition-transform duration-300 group-hover:rotate-180"
                    xmlns="http://www.w3.org/2000/svg"
                    transform="rotate(270)"
                >
                    <path
                        d="M15 6L9 12L15 18"
                        stroke="#000000"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                </svg>
            </a>

            {/* Dropdown (fixed so it doesn't affect document width) */}
            <div
                ref={menuRef}
                className="hidden group-hover:flex bg-[#F3F7FB] rounded-xl shadow-xl p-6 z-[9999] transition-all duration-200 ease-out opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0"
                style={style}
            >
                <div className="flex w-full gap-[42px]">
                    {/* Left: dynamic columns */}
                    <div
                        className="flex flex-wrap gap-6 flex-1"
                        style={{
                            width: "60%",
                            maxWidth: "1028px",
                            minWidth: 0,
                        }}
                    >
                        {groupedItems.map((col, colIndex) => (
                            <div
                                key={colIndex}
                                className="flex flex-col gap-[20px] min-w-[200px] flex-1"
                                style={{ minWidth: 0 }}
                            >
                                {col.map((item, i) => (
                                    <Link
                                        key={i}
                                        href={item.link}
                                        className="flex items-center gap-[20px] p-[10px] rounded-lg border border-[#2B4DFF1F] transition bg-gray-50/50 hover:bg-[#2B4DFF0A]"
                                    >
                                        <div
                                            className={`w-10 h-10 rounded-md flex items-center justify-center ${item.color || "bg-[var(--color-primary)]/10"
                                                }`}
                                        >
                                            <Image
                                                src={item.icon}
                                                alt={item.title}
                                                className="w-10 h-10 object-contain"
                                                width={20}
                                                height={20}
                                            />
                                        </div>
                                        <span className="text-[15px] text-[#0A165E] hover:text-[var(--color-primary)] font-medium">
                                            {item.title}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* Right: image + CTA */}
                    <div className="w-[260px] rounded-lg max-h-80 border border-[#2B4DFF1F] transition bg-gray-50/50 hover:bg-[#2B4DFF0A] gap-[20px] p-[10px] flex flex-col items-center justify-between">
                        <Image
                            src={sideImage}
                            alt="Side Image"
                            width={230}
                            height={180}
                            className="rounded-lg mb-3 object-cover"
                        />
                        <div className="flex flex-row items-center justify-center">
                            <div className="text-center text-sm text-gray-600 mb-2">
                                <Image
                                    src={ratingImg}
                                    alt="Rating"
                                    width={100}
                                    height={20}
                                    className="mx-auto mb-1"
                                />
                            </div>
                            <a
                                href={ctaLink}
                                className="w-full text-center bg-[var(--color-primary)] text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
                            >
                                <span className="text-white">{ctaLabel}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
