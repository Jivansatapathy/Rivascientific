"use client";
import dynamic from "next/dynamic";

import { HeaderProps } from "@/types";
import Image from "next/image";
import Link from "next/link";
const MegaMenu = dynamic(() => import("./MegaMenu"), { ssr: false });


export default function Header({
  aboutMenu,
  servicesMenu,
}: HeaderProps) {

  return (
    <header className="relative z-50 overflow-visible w-full hidden lg:block bg-white">
      {/* Top Bar */}
      <div className="w-full flex flex-wrap items-center justify-between py-2 sm:py-2.5 md:py-3 lg:py-[14.5px] px-2 sm:px-4 md:px-6 lg:px-[10px] text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium">

        {/* Left Side — Contact Info */}
        <div className="flex flex-wrap items-center gap-6">
          {/* Email */}
          <div className="flex items-center gap-2 text-text pl-[10px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-white"
            >
              <path d="M21 3C21.5523 3 22 3.44772 22 4V20.0066C22 20.5552 21.5447 21 21.0082 21H2.9918C2.44405 21 2 20.5551 2 20.0066V19H20V7.3L12 14.5L2 5.5V4C2 3.44772 2.44772 3 3 3H21ZM8 15V17H0V15H8ZM5 10V12H0V10H5ZM19.5659 5H4.43414L12 11.8093L19.5659 5Z" />
            </svg>
            <Link href="mailto:hello@rivascientific.com" className="hover:underline">
              hello@rivascientific.com
            </Link>
          </div>

          {/* Divider */}
          <span className="hidden md:inline-block w-px h-4 bg-white/40"></span>

          {/* Phone */}
          <div className="flex items-center gap-2 text-text pl-[10px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 20 21"
              className="fill-white"
            >
              <path d="M15.8147 12.407C15.4047 11.98 14.9101 11.7518 14.3859 11.7518C13.866 11.7518 13.3671 11.9758 12.9402 12.4028L11.6044 13.7344C11.4945 13.6752 11.3846 13.6202 11.2789 13.5653C11.1267 13.4892 10.983 13.4173 10.8604 13.3412C9.6091 12.5465 8.47196 11.5108 7.38132 10.1708C6.85291 9.50286 6.49782 8.94063 6.23995 8.36994C6.58659 8.0529 6.90786 7.72317 7.22068 7.40612C7.33905 7.28776 7.45741 7.16517 7.57577 7.0468C8.4635 6.15908 8.4635 5.00926 7.57577 4.12153L6.42173 2.96748C6.29068 2.83643 6.15541 2.70116 6.02859 2.56589C5.77495 2.3038 5.50863 2.03325 5.23386 1.77961C4.82381 1.37379 4.33345 1.1582 3.81772 1.1582C3.30199 1.1582 2.80317 1.37379 2.38045 1.77961L0.934715 3.23803C0.393623 3.77912 0.0850311 4.43857 0.0173946 5.20371C-0.0840601 6.43808 0.279486 7.5879 0.558487 8.34035C1.24331 10.1877 2.26631 11.8997 3.79236 13.7344C5.64391 15.9452 7.87168 17.6911 10.4165 18.9212C11.3888 19.382 12.6866 19.9273 14.1365 20.0203C14.2253 20.0246 14.3183 20.0288 14.4028 20.0288C15.3793 20.0288 16.1994 19.6779 16.842 18.9804C17.3323 18.452 17.5987 18.1941 18.1482 17.6488C18.5667 17.2134 18.7865 16.7061 18.7865 16.1862C18.7865 15.662 18.5625 15.159 18.1355 14.7362L15.8147 12.407Z"></path>
            </svg>
            <Link href="tel:+14705634813" className="hover:underline">
              +1 (470) 563-4813
            </Link>
          </div>
        </div>

        {/* Right Side — Address & Socials */}
        <div className="flex items-center gap-4">
          {/* Address */}
          <div className="flex items-center gap-2 text-text pl-[10px]">
            <Image
              src="/assets/usa_flag.webp"
              alt="USA Flag"
              className="w-5 h-5"
              width={100}
              height={100}
              quality={75}
              priority={false}
            />
            <Link
              href="https://www.google.com/maps/place/210+Stonebrier+Ln,+Alpharetta,+GA+30004,+USA/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              210 Stonebrier Ln, Alpharetta, GA 30004
            </Link>
          </div>

          {/* Divider */}
          <span className="hidden md:inline-block w-px h-4 bg-white/40"></span>

          {/* Social Icons (placeholder for now) */}
          <div className="flex gap-3">
            <Link href="#" aria-label="Facebook" className="hover:text-gray-200">
              <svg aria-hidden="true" className="e-font-icon-svg e-fab-facebook-f w-[14px] h-[14px] fill-white" viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"></path></svg>
            </Link>
            <Link href="#" aria-label="X (Twitter)" className="hover:text-gray-200">
              <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[14px] h-[14px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path></svg>
            </Link>
            <Link href="#" aria-label="Dribbble" className="hover:text-gray-200">
              <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[14px] h-[14px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.252 8 8 119.252 8 256s111.252 248 248 248 248-111.252 248-248S392.748 8 256 8zm163.97 114.366c29.503 36.046 47.369 81.957 47.835 131.955-6.984-1.477-77.018-15.682-147.502-6.818-5.752-14.041-11.181-26.393-18.617-41.614 78.321-31.977 113.818-77.482 118.284-83.523zM396.421 97.87c-3.81 5.427-35.697 48.286-111.021 76.519-34.712-63.776-73.185-116.168-79.04-124.008 67.176-16.193 137.966 1.27 190.061 47.489zm-230.48-33.25c5.585 7.659 43.438 60.116 78.537 122.509-99.087 26.313-186.36 25.934-195.834 25.809C62.38 147.205 106.678 92.573 165.941 64.62zM44.17 256.323c0-2.166.043-4.322.108-6.473 9.268.19 111.92 1.513 217.706-30.146 6.064 11.868 11.857 23.915 17.174 35.949-76.599 21.575-146.194 83.527-180.531 142.306C64.794 360.405 44.17 310.73 44.17 256.323zm81.807 167.113c22.127-45.233 82.178-103.622 167.579-132.756 29.74 77.283 42.039 142.053 45.189 160.638-68.112 29.013-150.015 21.053-212.768-27.882zm248.38 8.489c-2.171-12.886-13.446-74.897-41.152-151.033 66.38-10.626 124.7 6.768 131.947 9.055-9.442 58.941-43.273 109.844-90.795 141.978z"></path></svg>
            </Link>
            <Link href="#" aria-label="LinkedIn" className="hover:text-gray-200">
              <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[14px] h-[14px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path></svg>
            </Link>
            <Link href="#" aria-label="Pinterest" className="hover:text-gray-200">
              <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[14px] h-[14px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M496 256c0 137-111 248-248 248-25.6 0-50.2-3.9-73.4-11.1 10.1-16.5 25.2-43.5 30.8-65 3-11.6 15.4-59 15.4-59 8.1 15.4 31.7 28.5 56.8 28.5 74.8 0 128.7-68.8 128.7-154.3 0-81.9-66.9-143.2-152.9-143.2-107 0-163.9 71.8-163.9 150.1 0 36.4 19.4 81.7 50.3 96.1 4.7 2.2 7.2 1.2 8.3-3.3.8-3.4 5-20.3 6.9-28.1.6-2.5.3-4.7-1.7-7.1-10.1-12.5-18.3-35.3-18.3-56.6 0-54.7 41.4-107.6 112-107.6 60.9 0 103.6 41.5 103.6 100.9 0 67.1-33.9 113.6-78 113.6-24.3 0-42.6-20.1-36.7-44.8 7-29.5 20.5-61.3 20.5-82.6 0-19-10.2-34.9-31.4-34.9-24.9 0-44.9 25.7-44.9 60.2 0 22 7.4 36.8 7.4 36.8s-24.5 103.8-29 123.2c-5 21.4-3 51.6-.9 71.2C65.4 450.9 0 361.1 0 256 0 119 111 8 248 8s248 111 248 248z"></path></svg>
            </Link>
            <Link href="#" aria-label="Youtube" className="hover:text-gray-200">
              <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[14px] h-[14px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"></path></svg>
            </Link>
            <Link href="#" aria-label="behance" className="hover:text-gray-200">
              <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[14px] h-[14px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2.6-8.7.6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z"></path></svg>
            </Link>
            <Link href="#" aria-label="Instagram" className="hover:text-gray-200">
              <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[14px] h-[14px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path></svg>
            </Link>

          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="w-full flex flex-nowrap flex-row items-center justify-between py-0 text-sm bg-white">
        <div className="flex items-center gap-2 text-text pl-2 sm:pl-4 md:pl-6 lg:pl-[10px] w-[20%] min-w-[120px] pointer-events-auto z-[50]">
          <Link href="/"  prefetch aria-label="Riva Scientific Home">
            <Image
              src="/assets/rivascientific-logo-website.webp"
              alt="Riva Scientific Logo"
              width={140}
              height={32}
              quality={100}
              className="w-auto h-auto max-w-[140px] cursor-pointer"
            />
          </Link> 
        </div>
        <nav className="flex items-center justify-center w-[65%] pl-2 sm:pl-4 md:pl-6 lg:pl-[10px] text-text">
          <ul className="flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 flex-wrap text-[#0A165E]">
            <li className="py-4 sm:py-6 md:py-8 lg:py-[38px] group">
              <MegaMenu 
                title="Why Riva Scientific" 
                items={aboutMenu}
                sideImage="/assets/recruitment.jpg"
                ratingImg="/assets/servicepage/tustipoilot_rating.png"
                ctaLink="/contact"
              />
            </li>
            <li className="py-4 sm:py-6 md:py-8 lg:py-[38px] group">
              <MegaMenu 
                title="Services" 
                items={servicesMenu || []}
                sideImage="/assets/lifescience.jpg"
                ratingImg="/assets/servicepage/tustipoilot_rating.png"
                ctaLink="/contact"
              />
            </li>
            <li className="py-4 sm:py-6 md:py-8 lg:py-[38px]">
              <Link href="/ai" className="hover:text-[var(--color-primary)] text-sm sm:text-base font-medium transition">
                AI
              </Link>
            </li>
            <li className="py-4 sm:py-6 md:py-8 lg:py-[38px]">
              <Link href="/partnership" className="hover:text-[var(--color-primary)] text-sm sm:text-base font-medium transition">
                Partnership
              </Link>
            </li>
            <li className="py-4 sm:py-6 md:py-8 lg:py-[38px]">
              <Link href="/hire-talent" className="hover:text-[var(--color-primary)] text-sm sm:text-base font-medium transition">
                Hire Talent
              </Link>
            </li>
            <li className="py-4 sm:py-6 md:py-8 lg:py-[38px]">
              <Link href="/ready-solutions" className="hover:text-[var(--color-primary)] text-sm sm:text-base font-medium transition">
                Ready Solutions
              </Link>
            </li>
            <li className="py-4 sm:py-6 md:py-8 lg:py-[38px]">
              <Link href="/contact" className="hover:text-[var(--color-primary)] text-sm sm:text-base font-medium transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-2 sm:gap-4 md:gap-5 lg:gap-6 w-[30%] text-text pr-2 sm:pr-4 md:pr-6 lg:pr-[20px]">
          {/* 🔍 Search Button */}
          <button
            type="button"
            className="hover:text-[var(--color-primary)] transition relative"
            aria-label="Search"
          >
            <svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C12.8487 19 14.551 18.3729 15.9056 17.3199L19.2929 20.7071C19.6834 21.0976 20.3166 21.0976 20.7071 20.7071C21.0976 20.3166 21.0976 19.6834 20.7071 19.2929L17.3199 15.9056C18.3729 14.551 19 12.8487 19 11C19 6.58172 15.4183 3 11 3ZM5 11C5 7.68629 7.68629 5 11 5C14.3137 5 17 7.68629 17 11C17 14.3137 14.3137 17 11 17C7.68629 17 5 14.3137 5 11Z" fill="#000"></path> </g></svg>
          </button>

          <span className="w-[1px] h-6 bg-gray-300"></span>

          {/* ☰ Menu Toggle */}
          <button
            type="button"
            className="flex items-center gap-2 hover:text-[var(--color-primary)] transition"
            aria-label="Open menu"
          >
            <svg className="w-[28px] h-[28px]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" transform="matrix(-1, 0, 0, 1, 0, 0)"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M4 7C4 6.44771 4.44772 6 5 6H24C24.5523 6 25 6.44771 25 7C25 7.55229 24.5523 8 24 8H5C4.44772 8 4 7.55229 4 7Z" fill="#000000"></path><path d="M4 13.9998C4 13.4475 4.44772 12.9997 5 12.9997L16 13C16.5523 13 17 13.4477 17 14C17 14.5523 16.5523 15 16 15L5 14.9998C4.44772 14.9998 4 14.552 4 13.9998Z" fill="#000000"></path><path d="M5 19.9998C4.44772 19.9998 4 20.4475 4 20.9998C4 21.552 4.44772 21.9997 5 21.9997H22C22.5523 21.9997 23 21.552 23 20.9998C23 20.4475 22.5523 19.9998 22 19.9998H5Z" fill="#000000"></path></g></svg>
          </button>

          <Link
            href="/contact"
            className="hidden xl:inline-flex items-center gap-2 bg-[var(--color-primary)] text-[#fff] font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-[17px] h-[17px] text-white" viewBox="0 0 20 21"><path fill="white" d="M15.8147 12.407C15.4047 11.98 14.9101 11.7518 14.3859 11.7518C13.866 11.7518 13.3671 11.9758 12.9402 12.4028L11.6044 13.7344C11.4945 13.6752 11.3846 13.6202 11.2789 13.5653C11.1267 13.4892 10.983 13.4173 10.8604 13.3412C9.6091 12.5465 8.47196 11.5108 7.38132 10.1708C6.85291 9.50286 6.49782 8.94063 6.23995 8.36994C6.58659 8.0529 6.90786 7.72317 7.22068 7.40612C7.33905 7.28776 7.45741 7.16517 7.57577 7.0468C8.4635 6.15908 8.4635 5.00926 7.57577 4.12153L6.42173 2.96748C6.29068 2.83643 6.15541 2.70116 6.02859 2.56589C5.77495 2.3038 5.50863 2.03325 5.23386 1.77961C4.82381 1.37379 4.33345 1.1582 3.81772 1.1582C3.30199 1.1582 2.80317 1.37379 2.38045 1.77961C2.37622 1.78384 2.37622 1.78384 2.37199 1.78807L0.934715 3.23803C0.393623 3.77912 0.0850311 4.43857 0.0173946 5.20371C-0.0840601 6.43808 0.279486 7.5879 0.558487 8.34035C1.24331 10.1877 2.26631 11.8997 3.79236 13.7344C5.64391 15.9452 7.87168 17.6911 10.4165 18.9212C11.3888 19.382 12.6866 19.9273 14.1365 20.0203C14.2253 20.0246 14.3183 20.0288 14.4028 20.0288C15.3793 20.0288 16.1994 19.6779 16.842 18.9804C16.8462 18.972 16.8547 18.9677 16.8589 18.9593C17.0787 18.693 17.3323 18.452 17.5987 18.1941C17.7804 18.0208 17.9664 17.8391 18.1482 17.6488C18.5667 17.2134 18.7865 16.7061 18.7865 16.1862C18.7865 15.662 18.5625 15.159 18.1355 14.7362L15.8147 12.407ZM17.3281 16.8583C17.3239 16.8583 17.3239 16.8626 17.3281 16.8583C17.1632 17.0359 16.9942 17.1965 16.8124 17.3741C16.5376 17.6361 16.2586 17.9109 15.9965 18.2195C15.5696 18.6761 15.0665 18.8916 14.4071 18.8916C14.3437 18.8916 14.276 18.8916 14.2126 18.8874C12.9571 18.8071 11.7904 18.3167 10.9153 17.8982C8.52269 16.74 6.42173 15.0955 4.67586 13.0115C3.23436 11.2741 2.27054 9.66772 1.63222 7.94299C1.23908 6.8904 1.09535 6.0703 1.15876 5.29671C1.20103 4.80212 1.39126 4.39207 1.74213 4.04121L3.18363 2.59971C3.39077 2.40525 3.61058 2.29957 3.82618 2.29957C4.09249 2.29957 4.30809 2.46021 4.44336 2.59548C4.44759 2.59971 4.45181 2.60393 4.45604 2.60816C4.7139 2.84912 4.95909 3.09853 5.21695 3.36484C5.348 3.50012 5.48327 3.63539 5.61854 3.77489L6.77259 4.92894C7.22068 5.37703 7.22068 5.7913 6.77259 6.2394C6.65 6.36199 6.53163 6.48458 6.40904 6.60294C6.05395 6.96649 5.71577 7.30467 5.348 7.6344C5.33954 7.64285 5.33109 7.64708 5.32686 7.65553C4.96331 8.01908 5.03095 8.37417 5.10704 8.61513C5.11127 8.62781 5.1155 8.64049 5.11972 8.65317C5.41986 9.38026 5.84259 10.0651 6.48514 10.8809L6.48936 10.8852C7.65609 12.3225 8.88623 13.4427 10.2432 14.3008C10.4165 14.4107 10.5941 14.4995 10.7631 14.584C10.9153 14.6601 11.0591 14.732 11.1816 14.8081C11.1986 14.8165 11.2155 14.8292 11.2324 14.8377C11.3761 14.9095 11.5114 14.9434 11.6509 14.9434C12.0017 14.9434 12.2216 14.7235 12.2934 14.6517L13.7391 13.206C13.8829 13.0622 14.1112 12.8889 14.3775 12.8889C14.6396 12.8889 14.8552 13.0538 14.9862 13.1975C14.9904 13.2017 14.9904 13.2017 14.9947 13.206L17.3239 15.5352C17.7593 15.9664 17.7593 16.4102 17.3281 16.8583Z"></path><path fill="white" d="M10.8096 4.76393C11.9171 4.94993 12.9232 5.47412 13.7264 6.2773C14.5296 7.08048 15.0496 8.08658 15.2398 9.19412C15.2863 9.47312 15.5272 9.66758 15.802 9.66758C15.8358 9.66758 15.8654 9.66335 15.8992 9.65912C16.2121 9.6084 16.4192 9.31249 16.3685 8.99967C16.1402 7.65962 15.5061 6.43794 14.5381 5.46989C13.57 4.50184 12.3483 3.86775 11.0083 3.63948C10.6955 3.58875 10.4038 3.79589 10.3488 4.10448C10.2939 4.41307 10.4968 4.71321 10.8096 4.76393Z"></path><path fill="white" d="M19.9914 8.83526C19.6152 6.62862 18.5752 4.62066 16.9773 3.02275C15.3794 1.42484 13.3715 0.384928 11.1648 0.00870037C10.8562 -0.0462543 10.5645 0.16511 10.5096 0.473701C10.4589 0.78652 10.666 1.0782 10.9788 1.13316C12.9487 1.46711 14.7453 2.40134 16.1741 3.82594C17.603 5.25476 18.533 7.05135 18.8669 9.02126C18.9134 9.30026 19.1544 9.49472 19.4292 9.49472C19.463 9.49472 19.4926 9.49049 19.5264 9.48626C19.835 9.43976 20.0463 9.14385 19.9914 8.83526Z"></path></svg>
            <span className="text-white">
              Let’s Talk</span>
          </Link>
        </div>

      </div>
    </header>
  );
}
