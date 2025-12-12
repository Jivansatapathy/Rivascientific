"use client";
import Image from "next/image";
import Link from "next/link";
import { address, links, logos, reviews, footerServices } from "@/data/navigation/footer";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0A165E] text-white">
      {/* Top Section */}
      <div className="main-container flex flex-col w-full h-auto px-6 sm:px-10 lg:px-[5%] py-10">
        {/* Section A */}
        <div className="sec-a flex flex-col lg:flex-row justify-between gap-10 pb-10">
          {/* Left Side */}
          <div className="left w-full lg:w-[58%]">
            <div className="details">
              <Image
                src="/assets/rivascientific-logo-website.webp"
                alt="Riva Scientific"
                width={178}
                height={40}
                quality={100}
                className="mb-5"
              />
              <p className="text-[#ffffffb3] text-[15px] leading-relaxed">
                Riva Scientific – Leading recruitment and life science solutions provider. 
                Specializing in permanent placement, contract staffing, executive search, 
                talent consulting, and comprehensive life science services including system 
                validation, compliance, and GxP solutions. Connecting specialized talent 
                with leading organizations across life sciences, pharmaceuticals, healthcare, 
                and scientific innovation.
              </p>
            </div>

            {/* Addresses */}
            <div className="address grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {address.map((item) => (
                <div key={item.country} className="flex flex-col">
                  <h3 className="font-semibold text-white mb-2 text-lg sm:text-xl">
                    {item.country}
                  </h3>
                  <p className="text-[#ffffff80] text-[15px] leading-snug">
                    {item.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div className="right w-full lg:w-[40%] flex flex-col gap-8">
            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-white mb-4 text-xl sm:text-2xl">
                Company
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 pl-2 sm:pl-5">
                {links.map((link, index) => {
                  const isInternal = link.link.startsWith('/') && link.link !== '#';
                  return (
                    <li
                      key={index}
                      className="text-[15px] text-[#ffffff80] hover:text-white transition"
                    >
                      {isInternal ? (
                        <Link href={link.link}>
                          {link.name}
                        </Link>
                      ) : (
                        <a
                          href={link.link}
                          target={link.link.startsWith('http') ? "_blank" : undefined}
                          rel={link.link.startsWith('http') ? "noopener noreferrer" : undefined}
                        >
                          {link.name}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Our Products - Only show if logos exist */}
            {logos.length > 0 && (
              <div>
                <h3 className="font-semibold text-white mb-4 text-xl sm:text-2xl">
                  Our Products
                </h3>
                <div className="flex flex-wrap gap-5 sm:gap-8">
                  {logos.map((logo: { img: string; name: string }, index: number) => (
                    <Image
                      key={index}
                      src={logo.img}
                      alt={logo.name}
                      width={90}
                      height={90}
                      quality={100}
                      className="object-contain"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Inquiry Sections */}
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 pt-5">
              <div className="w-full sm:w-1/2">
                <h3 className="font-semibold text-white mb-2 text-xl">
                  Project Inquiry
                </h3>
                <ul className="space-y-1">
                  <li className="text-[#ffffff80] text-[15px]">
                    Call :{" "}
                    <a href="tel:+1-(470)563-4813" className="hover:text-white">
                      +1-(470) 563-4813
                    </a>
                  </li>
                  <li className="text-[#ffffff80] text-[15px]">
                    Email :{" "}
                    <a
                      href="mailto:hello@rivascientific.com"
                      className="hover:text-white"
                    >
                      hello@rivascientific.com
                    </a>
                  </li>
                </ul>
              </div>
              <div className="w-full sm:w-1/2">
                <h3 className="font-semibold text-white mb-2 text-xl">
                  Career Inquiry
                </h3>
                <ul className="space-y-1">
                  <li className="text-[#ffffff80] text-[15px]">
                    Call :{" "}
                    <a
                      href="tel:+91-9737882244"
                      className="hover:text-white"
                    >
                      +91-9737882244
                    </a>
                  </li>
                  <li className="text-[#ffffff80] text-[15px]">
                    Email :{" "}
                    <a
                      href="mailto:hr@rivascientific.com"
                      className="hover:text-white"
                    >
                      hr@rivascientific.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Section B — Reviews */}
        <div className="sec-b border border-white rounded-[20px] p-4 sm:p-6 bg-[#ffffff30] flex flex-wrap justify-center gap-4">
          {reviews.map((item, index) => (
            <div
              key={item.name}
              className={`flex flex-col items-center justify-center w-1/2 sm:w-[30%] md:w-[18%] text-center py-2 ${index !== reviews.length - 1 ? "sm:border-r sm:border-white" : ""
                }`}
            >
              <div className="flex items-center justify-center gap-2 text-white font-medium text-lg">
                {item.logo ? (
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={80}
                    height={30}
                    quality={100}
                    className="object-contain"
                  />
                ) : (
                  <span>{item.name}</span>
                )}
              </div>
              <div className="flex items-center gap-1 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#FFC107"
                  className="w-4 h-4"
                >
                  <path d="M12 .587l3.668 7.435L24 9.587l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.434 0 9.587l8.332-1.565z" />
                </svg>
                <span className="text-[#C4C8E2] text-[15px]">{item.rating}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Section C — Services */}
        <div className="sec-c grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 pt-10">
          {footerServices.map((category) => (
            <div key={category.title}>
              <h3 className="font-semibold text-white pb-[25px] sm:text-xl text-[24px]">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.links.map((link) => {
                  const isInternal = link.link.startsWith('/');
                  return (
                    <li key={link.name} className=" text-[16px] text-[#ffffff80] pb-[6px] w-[90%]" >
                      {isInternal ? (
                        <Link
                          href={link.link}
                          className="text-[#C4C8E2] hover:text-white text-[15px] leading-relaxed transition"
                        >
                          {link.name}
                        </Link>
                      ) : (
                        <a
                          href={link.link}
                          className="text-[#C4C8E2] hover:text-white text-[15px] leading-relaxed transition"
                        >
                          {link.name}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row bg-black text-white px-6 sm:px-[5%] border-t-2 border-white items-center h-auto sm:h-[70px] py-4 sm:py-0 justify-between gap-4">
        <span className="text-[14px] text-center sm:text-left w-full sm:w-1/3">
          Copyright © 2014 - 2025 All Rights Reserved.
        </span>
        <div className="flex gap- w-[33.3%] justify-center">
          <a href="#" aria-label="Facebook" className="hover:text-gray-200 w-[40px] h-[40px] flex items-center justify-center">
            <svg aria-hidden="true" className="e-font-icon-svg e-fab-facebook-f w-[20px] h-[20px] fill-white" viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"></path></svg>
          </a>
          <a href="#" aria-label="X (Twitter)" className="hover:text-gray-200  w-[40px] h-[40px] flex items-center justify-center">
            <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[20px] h-[20px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path></svg>
          </a>
          <a href="#" aria-label="Dribbble" className="hover:text-gray-200  w-[40px] h-[40px] flex items-center justify-center">
            <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[20px] h-[20px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.252 8 8 119.252 8 256s111.252 248 248 248 248-111.252 248-248S392.748 8 256 8zm163.97 114.366c29.503 36.046 47.369 81.957 47.835 131.955-6.984-1.477-77.018-15.682-147.502-6.818-5.752-14.041-11.181-26.393-18.617-41.614 78.321-31.977 113.818-77.482 118.284-83.523zM396.421 97.87c-3.81 5.427-35.697 48.286-111.021 76.519-34.712-63.776-73.185-116.168-79.04-124.008 67.176-16.193 137.966 1.27 190.061 47.489zm-230.48-33.25c5.585 7.659 43.438 60.116 78.537 122.509-99.087 26.313-186.36 25.934-195.834 25.809C62.38 147.205 106.678 92.573 165.941 64.62zM44.17 256.323c0-2.166.043-4.322.108-6.473 9.268.19 111.92 1.513 217.706-30.146 6.064 11.868 11.857 23.915 17.174 35.949-76.599 21.575-146.194 83.527-180.531 142.306C64.794 360.405 44.17 310.73 44.17 256.323zm81.807 167.113c22.127-45.233 82.178-103.622 167.579-132.756 29.74 77.283 42.039 142.053 45.189 160.638-68.112 29.013-150.015 21.053-212.768-27.882zm248.38 8.489c-2.171-12.886-13.446-74.897-41.152-151.033 66.38-10.626 124.7 6.768 131.947 9.055-9.442 58.941-43.273 109.844-90.795 141.978z"></path></svg>
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-gray-200  w-[40px] h-[40px] flex items-center justify-center">
            <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[20px] h-[20px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path></svg>
          </a>
          <a href="#" aria-label="Pinterest" className="hover:text-gray-200  w-[40px] h-[40px] flex items-center justify-center">
            <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[20px] h-[20px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M496 256c0 137-111 248-248 248-25.6 0-50.2-3.9-73.4-11.1 10.1-16.5 25.2-43.5 30.8-65 3-11.6 15.4-59 15.4-59 8.1 15.4 31.7 28.5 56.8 28.5 74.8 0 128.7-68.8 128.7-154.3 0-81.9-66.9-143.2-152.9-143.2-107 0-163.9 71.8-163.9 150.1 0 36.4 19.4 81.7 50.3 96.1 4.7 2.2 7.2 1.2 8.3-3.3.8-3.4 5-20.3 6.9-28.1.6-2.5.3-4.7-1.7-7.1-10.1-12.5-18.3-35.3-18.3-56.6 0-54.7 41.4-107.6 112-107.6 60.9 0 103.6 41.5 103.6 100.9 0 67.1-33.9 113.6-78 113.6-24.3 0-42.6-20.1-36.7-44.8 7-29.5 20.5-61.3 20.5-82.6 0-19-10.2-34.9-31.4-34.9-24.9 0-44.9 25.7-44.9 60.2 0 22 7.4 36.8 7.4 36.8s-24.5 103.8-29 123.2c-5 21.4-3 51.6-.9 71.2C65.4 450.9 0 361.1 0 256 0 119 111 8 248 8s248 111 248 248z"></path></svg>
          </a>
          <a href="#" aria-label="Youtube" className="hover:text-gray-200  w-[40px] h-[40px] flex items-center justify-center">
            <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[20px] h-[20px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"></path></svg>
          </a>
          <a href="#" aria-label="behance" className="hover:text-gray-200  w-[40px] h-[40px] flex items-center justify-center">
            <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[20px] h-[20px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2.6-8.7.6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z"></path></svg>
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-gray-200  w-[40px] h-[40px] flex items-center justify-center">
            <svg aria-hidden="true" className="e-font-icon-svg e-fab-linkedin-in w-[20px] h-[20px] fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path></svg>
          </a>

        </div>
      </div>
    </footer>
  );
}
