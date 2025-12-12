"use client";
import { useEffect } from "react";
import Image from "next/image";
import { useState } from "react";
import MegaMenuMobile from "./MegaMenuMobile";
import { MegaMenuItem } from "@/types";


interface SideMenuProps {
    isOpen: boolean;
    onClose: () => void;
    aboutMenu?: MegaMenuItem[];
    servicesMenu?: MegaMenuItem[];
}


export default function SideMenu({
    isOpen,
    onClose,
    aboutMenu,
    servicesMenu,
}: SideMenuProps) {
    const [openAccordion, setOpenAccordion] = useState<string | null>(null);

    // ESC key closes menu
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    const toggleAccordion = (section: string) =>
        setOpenAccordion(openAccordion === section ? null : section);

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={onClose}
            ></div>

            {/* Slide Menu */}
            <div
                className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Header */}
                <div className="flex justify-between items-center px-[40px] py-[40px]">
                    <Image
                        src="/assets/rivascientific-logo-website.webp"
                        alt="Riva Scientific Logo"
                        width={130}
                        height={40}
                    />
                    <button
                        onClick={onClose}
                        aria-label="Close menu"
                        className="text-gray-500 hover:text-gray-800 text-2xl"
                    >
                        ✕
                    </button>
                </div>

                <div className="overflow-y-auto h-[calc(100%-4rem)] px-[40px] pb-[40px] space-y-4">
                    {/* Accordion Items */}
                    <div className="space-y-3">
                        {/* About */}
                        <div className="pb-2">
                            <button
                                className="flex justify-between items-center w-full text-medium font-medium text-[#0A165E]"
                                onClick={() => toggleAccordion("about")}
                            >
                                About
                                <span
                                    className={`transform transition-transform ${openAccordion === "about" ? "rotate-180" : ""
                                        }`}
                                >
                                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 mt-[2px] transition-transform duration-300 group-hover:rotate-180" xmlns="http://www.w3.org/2000/svg" transform="rotate(270)"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M15 6L9 12L15 18" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                                </span>
                            </button>
                            {openAccordion === "about" && (
                                <div className="mt-3">
                                    <MegaMenuMobile title="About" items={aboutMenu || []} />
                                </div>
                            )}
                        </div>

                        {/* Services */}
                        <div className="pb-2">
                            <button
                                className="flex justify-between items-center w-full text-medium font-medium text-[#0A165E] "
                                onClick={() => toggleAccordion("services")}
                            >
                                Services
                                <span
                                    className={`transform transition-transform ${openAccordion === "services" ? "rotate-180" : ""
                                        }`}
                                >
                                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 mt-[2px] transition-transform duration-300 group-hover:rotate-180" xmlns="http://www.w3.org/2000/svg" transform="rotate(270)"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M15 6L9 12L15 18" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                                </span>
                            </button>
                            {openAccordion === "services" && (
                                <div className="mt-3">
                                    <MegaMenuMobile title="Services" items={servicesMenu || []} />
                                </div>
                            )}
                        </div>

                        {/* Other Simple Links */}
                        <div className="space-y-2 mt-5 text-medium text-[#0A165E] font-medium">
                            <a
                                href="/ai"
                                className="block text-medium text-[#0A165E] font-medium pb-[20px]"
                            >
                                AI
                            </a>
                            <a
                                href="/partnership"
                                className="block text-medium text-[#0A165E] font-medium pb-[20px]"
                            >
                                Partnership
                            </a>
                            <a
                                href="/hire-talent"
                                className="block text-medium text-[#0A165E] font-medium pb-[20px]"
                            >
                                Hire Talent
                            </a>
                            <a
                                href="#"
                                className="block text-medium text-[#0A165E] font-medium pb-[20px]"
                            >
                                Ready Solutions
                            </a>
                            <a
                                href="/contact"
                                className="block text-medium text-[#0A165E] font-medium pb-[20px]"
                            >
                                Contact Us
                            </a>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-6 flex flex-col gap-[26px] pb-[40px]">
                        <span className="text-large text-[#0A165E] font-medium">
                            Contact Us
                        </span>

                        <div className="flex flex-col justify-center items-start gap-[10px]">
                            <div className="flex flex-row justify-center gap-2">
                                <svg fill="#2B4DFF" className="w-[22px] h-[22px]" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M16.114-0.011c-6.559 0-12.114 5.587-12.114 12.204 0 6.93 6.439 14.017 10.77 18.998 0.017 0.020 0.717 0.797 1.579 0.797h0.076c0.863 0 1.558-0.777 1.575-0.797 4.064-4.672 10-12.377 10-18.998 0-6.618-4.333-12.204-11.886-12.204zM16.515 29.849c-0.035 0.035-0.086 0.074-0.131 0.107-0.046-0.032-0.096-0.072-0.133-0.107l-0.523-0.602c-4.106-4.71-9.729-11.161-9.729-17.055 0-5.532 4.632-10.205 10.114-10.205 6.829 0 9.886 5.125 9.886 10.205 0 4.474-3.192 10.416-9.485 17.657zM16.035 6.044c-3.313 0-6 2.686-6 6s2.687 6 6 6 6-2.687 6-6-2.686-6-6-6zM16.035 16.044c-2.206 0-4.046-1.838-4.046-4.044s1.794-4 4-4c2.207 0 4 1.794 4 4 0.001 2.206-1.747 4.044-3.954 4.044z"></path> </g></svg>
                                <span className="text-medium text-[#585B6F]">210 Stonebrier ln, Alpharetta, GA 30004.</span>
                            </div>
                            <div className="flex flex-row justify-center gap-2">
                                <svg viewBox="0 0 24 24" fill="none" className="w-[22px] h-[22px]" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M3 5.5C3 14.0604 9.93959 21 18.5 21C18.8862 21 19.2691 20.9859 19.6483 20.9581C20.0834 20.9262 20.3009 20.9103 20.499 20.7963C20.663 20.7019 20.8185 20.5345 20.9007 20.364C21 20.1582 21 19.9181 21 19.438V16.6207C21 16.2169 21 16.015 20.9335 15.842C20.8749 15.6891 20.7795 15.553 20.6559 15.4456C20.516 15.324 20.3262 15.255 19.9468 15.117L16.74 13.9509C16.2985 13.7904 16.0777 13.7101 15.8683 13.7237C15.6836 13.7357 15.5059 13.7988 15.3549 13.9058C15.1837 14.0271 15.0629 14.2285 14.8212 14.6314L14 16C11.3501 14.7999 9.2019 12.6489 8 10L9.36863 9.17882C9.77145 8.93713 9.97286 8.81628 10.0942 8.64506C10.2012 8.49408 10.2643 8.31637 10.2763 8.1317C10.2899 7.92227 10.2096 7.70153 10.0491 7.26005L8.88299 4.05321C8.745 3.67376 8.67601 3.48403 8.55442 3.3441C8.44701 3.22049 8.31089 3.12515 8.15802 3.06645C7.98496 3 7.78308 3 7.37932 3H4.56201C4.08188 3 3.84181 3 3.63598 3.09925C3.4655 3.18146 3.29814 3.33701 3.2037 3.50103C3.08968 3.69907 3.07375 3.91662 3.04189 4.35173C3.01413 4.73086 3 5.11378 3 5.5Z" stroke="#2B4DFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                                <a href="tel:+1-(470)563-4813"><span className="text-medium text-[#585B6F]">+1-(470) 563-4813</span></a>
                            </div>
                            <div className="flex flex-row justify-center gap-2">
                                <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" xmlns="http://www.w3.org/2000/svg" fill="#2B4DFF"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path fill="none" d="M0 0h24v24H0z"></path> <path d="M22 20.007a1 1 0 0 1-.992.993H2.992A.993.993 0 0 1 2 20.007V19h18V7.3l-8 7.2-10-9V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v16.007zM4.434 5L12 11.81 19.566 5H4.434zM0 15h8v2H0v-2zm0-5h5v2H0v-2z"></path> </g> </g></svg>
                                <a href="mailto:hello@rivascientific.com"><span className="text-medium text-[#585B6F]">hello@rivascientific.com</span></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
