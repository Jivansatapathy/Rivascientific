"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import HeadingIcon from "@/components/ui/HeadingIcon";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    website: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="bg-[#F9FAFB] py-20">
      <div className=" mx-auto px-[5%] grid lg:grid-cols-2 gap-10 items-start">
        {/* === LEFT SIDE === */}
        <div>
          <div className="flex items-center gap-2">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[var(--color-primary)] font-medium uppercase tracking-wide">
              Contact Us
            </h4>
          </div>

          <h2 className="text-[36px] leading-tight font-bold text-[#0A165E] mt-3">
            Get In Touch With Us
          </h2>

          <p className="text-gray-600 mt-3 text-medium">
            It is a long established fact that a reader will be distracted the
            readable content of a page when looking at layout the point.
          </p>

          {/* === Contact Info === */}
          <div className="space-y-6 mt-8">
            <div className="flex items-center gap-4">
              <div className="bg-[#2B4DFF] p-4 rounded-full">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-[#585B6F] text-sm uppercase">Email</p>
                <h4 className="text-[#0A165E] text-[20px] font-medium">
                  hello@rivascientific.com
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#2B4DFF] p-4 rounded-full">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-[#585B6F] text-sm uppercase">Phone</p>
                <h4 className="text-[#0A165E] text-[20px] font-medium">
                  +1-(470) 563-4813
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#2B4DFF] p-4 rounded-full">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-[#585B6F] text-sm uppercase">Address</p>
                <h4 className="text-[#0A165E] text-[20px] font-medium">
                  210 Stonebrier Ln, Alpharetta, GA 30004.
                </h4>
              </div>
            </div>
          </div>

          {/* === Map === */}
          <div className="mt-8 rounded-xl overflow-hidden shadow-md border border-gray-200">
            <iframe
              src="https://www.google.com/maps?q=London+Eye&output=embed"
              width="100%"
              height="200"
              allowFullScreen
              loading="lazy"
              className="rounded-xl w-full"
            ></iframe>
          </div>
        </div>

        {/* === RIGHT SIDE FORM === */}
        <div className="bg-[#14212B] px-[50px] py-[55px] rounded-2xl shadow-xl text-white">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-[25px]">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                onChange={handleChange}
                className="bg-[#FFFFFF0D] rounded-md px-[20px] py-[15px] w-full focus:outline-none"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                onChange={handleChange}
                className="bg-[#FFFFFF0D] rounded-md px-[20px] py-[15px] w-full focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="bg-[#FFFFFF0D] rounded-md px-[20px] py-[15px] w-full focus:outline-none"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                onChange={handleChange}
                className="bg-[#FFFFFF0D] rounded-md px-[20px] py-[15px] w-full focus:outline-none"
              />
            </div>

            <input
              type="text"
              name="website"
              placeholder="Company Website Url"
              onChange={handleChange}
              className="bg-[#FFFFFF0D] rounded-md px-[20px] py-[15px] w-full focus:outline-none"
            />

            <textarea
              name="message"
              placeholder="Write Your Message Here"
              rows={4}
              onChange={handleChange}
              className="bg-[#FFFFFF0D] rounded-md px-[20px] py-[15px] w-full focus:outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-[#2B4DFF] hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition-all"
            >
              Send Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
