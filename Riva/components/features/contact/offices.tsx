"use client";

import Image from "next/image";
import { contactData } from "@/data/pages/contact";
import { useState, useEffect } from "react";

// Hook to detect mobile view
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
};

export default function Offices() {
    const isMobile = useIsMobile();
    const { contactInfo } = contactData;

    return (
        <section className="py-20 bg-[#FFFFFF]">
            <div className="px-[5%] text-center">
                {/* Heading */}
                <div className="mb-10">
                    <div className="flex flex-row gap-2 align-middle items-center justify-center">
                        <svg className="w-[47px] h-[13px]" xmlns="http://www.w3.org/2000/svg" width="47" height="13" viewBox="0 0 47 13" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M5.99974 12.2126L0 5.99974L6.21291 -1.90735e-06L11.2057 5.17017H46.127V6.17017H12.1714L12.2126 6.21291L5.99974 12.2126Z" fill="#2B4DFF"></path></svg>
                        <h4 
                            className="text-blue-500 uppercase tracking-wide font-medium relative inline-block"
                            style={{
                                fontSize: isMobile ? '14px' : undefined,
                            }}
                        >
                            Locations
                        </h4>
                        <svg className="w-[47px] h-[13px] rotate-180" xmlns="http://www.w3.org/2000/svg" width="47" height="13" viewBox="0 0 47 13" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M5.99974 12.2126L0 5.99974L6.21291 -1.90735e-06L11.2057 5.17017H46.127V6.17017H12.1714L12.2126 6.21291L5.99974 12.2126Z" fill="#2B4DFF"></path></svg>
                    </div>
                    <h2 
                        className="font-bold text-[#0A165E] mt-2"
                        style={{
                            fontSize: isMobile ? '30px' : undefined,
                        }}
                    >
                        Available Office Branches
                    </h2>
                </div>

                {/* Offices Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {contactInfo.map((office) => (
                        <div
                            key={office.id}
                            className="bg-[#F5F6F7] rounded-2xl border border-[#3672FF30] overflow-hidden transition-all duration-300"
                        >
                            <div className="relative w-full h-[230px]">
                                <Image
                                    src={office.image}
                                    alt={office.country}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="px-[30px] pb-[45px] pt-[20px] text-left">
                                <h3 className="text-[24px] font-semibold text-[#0A165E] mb-[15px]">
                                    {office.country}
                                </h3>

                                <div className="flex items-start gap-2 mb-2 pb-[10px] pr-[50px] text-gray-600 text-medium">
                                    <span className="text-blue-500">
                                        <svg fill="#2B4DFF" className="w-[22px] h-[22px]" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M16.114-0.011c-6.559 0-12.114 5.587-12.114 12.204 0 6.93 6.439 14.017 10.77 18.998 0.017 0.020 0.717 0.797 1.579 0.797h0.076c0.863 0 1.558-0.777 1.575-0.797 4.064-4.672 10-12.377 10-18.998 0-6.618-4.333-12.204-11.886-12.204zM16.515 29.849c-0.035 0.035-0.086 0.074-0.131 0.107-0.046-0.032-0.096-0.072-0.133-0.107l-0.523-0.602c-4.106-4.71-9.729-11.161-9.729-17.055 0-5.532 4.632-10.205 10.114-10.205 6.829 0 9.886 5.125 9.886 10.205 0 4.474-3.192 10.416-9.485 17.657zM16.035 6.044c-3.313 0-6 2.686-6 6s2.687 6 6 6 6-2.687 6-6-2.686-6-6-6zM16.035 16.044c-2.206 0-4.046-1.838-4.046-4.044s1.794-4 4-4c2.207 0 4 1.794 4 4 0.001 2.206-1.747 4.044-3.954 4.044z"></path> </g></svg>
                                    </span>
                                    <p className="text-medium mb-0">{office.address}</p>
                                </div>

                                <div className="flex items-center gap-2 pb-[10px] pr-[50px] text-[#585B6f] text-medium">
                                    <span className="text-blue-500"> <svg viewBox="0 0 24 24" fill="none" className="w-[22px] h-[22px]" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M3 5.5C3 14.0604 9.93959 21 18.5 21C18.8862 21 19.2691 20.9859 19.6483 20.9581C20.0834 20.9262 20.3009 20.9103 20.499 20.7963C20.663 20.7019 20.8185 20.5345 20.9007 20.364C21 20.1582 21 19.9181 21 19.438V16.6207C21 16.2169 21 16.015 20.9335 15.842C20.8749 15.6891 20.7795 15.553 20.6559 15.4456C20.516 15.324 20.3262 15.255 19.9468 15.117L16.74 13.9509C16.2985 13.7904 16.0777 13.7101 15.8683 13.7237C15.6836 13.7357 15.5059 13.7988 15.3549 13.9058C15.1837 14.0271 15.0629 14.2285 14.8212 14.6314L14 16C11.3501 14.7999 9.2019 12.6489 8 10L9.36863 9.17882C9.77145 8.93713 9.97286 8.81628 10.0942 8.64506C10.2012 8.49408 10.2643 8.31637 10.2763 8.1317C10.2899 7.92227 10.2096 7.70153 10.0491 7.26005L8.88299 4.05321C8.745 3.67376 8.67601 3.48403 8.55442 3.3441C8.44701 3.22049 8.31089 3.12515 8.15802 3.06645C7.98496 3 7.78308 3 7.37932 3H4.56201C4.08188 3 3.84181 3 3.63598 3.09925C3.4655 3.18146 3.29814 3.33701 3.2037 3.50103C3.08968 3.69907 3.07375 3.91662 3.04189 4.35173C3.01413 4.73086 3 5.11378 3 5.5Z" stroke="#2B4DFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg></span>
                                    <p className="text-medium mb-0">{office.phone}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
