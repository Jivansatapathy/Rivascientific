"use client";

import Image from "next/image";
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

export default function ContactForm() {
    const isMobile = useIsMobile();
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        // 🔥 Replace this with API call later
    };

    return (
        <section className=" bg-white">
            <div className=" px-[5%]">
                {/* Heading */}
                <div className="text-center mb-10">
                    <div className="flex flex-row gap-2 align-middle items-center justify-center">
                        <svg className="w-[47px] h-[13px]" xmlns="http://www.w3.org/2000/svg" width="47" height="13" viewBox="0 0 47 13" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M5.99974 12.2126L0 5.99974L6.21291 -1.90735e-06L11.2057 5.17017H46.127V6.17017H12.1714L12.2126 6.21291L5.99974 12.2126Z" fill="#2B4DFF"></path></svg>
                        <h4 
                            className="text-blue-500 uppercase tracking-wide font-medium relative inline-block"
                            style={{
                                fontSize: isMobile ? '14px' : undefined,
                            }}
                        >
                            Any Query
                        </h4>
                        <svg className="w-[47px] h-[13px] rotate-180" xmlns="http://www.w3.org/2000/svg" width="47" height="13" viewBox="0 0 47 13" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M5.99974 12.2126L0 5.99974L6.21291 -1.90735e-06L11.2057 5.17017H46.127V6.17017H12.1714L12.2126 6.21291L5.99974 12.2126Z" fill="#2B4DFF"></path></svg>
                    </div>
                    <h2 
                        className="font-bold text-[#0A165E] mt-2"
                        style={{
                            fontSize: isMobile ? '30px' : undefined,
                        }}
                    >
                        Let&apos;s Contact With Us
                    </h2>
                </div>

                {/* Form Container */}
                <div className="bg-[#F9FAFB] border border-[#3672FF30] rounded-2xl z-10 shadow-lg p-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-[50px] relative">
                    {/* Left: Form */}
                    <form onSubmit={handleSubmit} className="space-y-6 min-w-[60%]">
                        {/* Name */}
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your Name*"
                            required
                            className="w-full border bg-white border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Phone */}
                        <div className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-3">
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91"
                                required
                                className="w-full focus:outline-none"
                            />
                        </div>

                        {/* Email */}
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email*"
                            required
                            className="w-full border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Message */}
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="About your project*"
                            required
                            rows={4}
                            className="w-full border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        ></textarea>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 transition-all"
                        >
                            Submit Now
                        </button>
                    </form>

                    {/* Right: Image */}
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="relative w-full h-[400px] rounded-xl overflow-hidden">
                            <Image
                                src="/assets/usa.jpg"
                                alt="Customer Support"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
