"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import HeadingIcon from "@/components/ui/HeadingIcon";

export default function ServicesContact() {
  return (
    <section className="w-full py-20 px-[5%] bg-[#f7f9ff]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse gap-10">
        
        {/* ===== LEFT SIDE - CONTACT INFO ===== */}
        <div className="flex-1">
          {/* Heading */}
          <div className="flex items-center gap-2 mb-3">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[var(--color-primary)] font-medium tracking-wide">
              Contact Us
            </h4>
          </div>

          <h2 className="text-[2rem] md:text-[2.5rem] font-extrabold text-[#0A165E] leading-tight mb-4">
            Get In Touch With Us
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-10">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at layout the point.
          </p>

          {/* Contact Info */}
          <div className="flex flex-col gap-6 mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#2B4DFF] text-white">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-gray-600 text-sm font-semibold uppercase">Email</p>
                <p className="text-[#0A165E] font-semibold">info@company.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#2B4DFF] text-white">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-gray-600 text-sm font-semibold uppercase">Phone</p>
                <p className="text-[#0A165E] font-semibold">561-555-7689</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#2B4DFF] text-white">
                <MapPin size={22} />
              </div>
              <div>
                <p className="text-gray-600 text-sm font-semibold uppercase">Address</p>
                <p className="text-[#0A165E] font-semibold">New Jersey, 07023, USA</p>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="w-full h-[200px] rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19801.698338965194!2d-0.1277583!3d51.507351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b333a540b0f%3A0x7ff9b1098ebcd26b!2sLondon%20Eye!5e0!3m2!1sen!2sus!4v1679260982223!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* ===== RIGHT SIDE - FORM ===== */}
        <div className="flex-1 bg-white border border-gray-200 rounded-2xl shadow-md p-8">
          <form className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:border-[#2B4DFF] bg-white"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:border-[#2B4DFF] bg-white"
            />
            <input
              type="text"
              placeholder="Phone"
              className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:border-[#2B4DFF] bg-white"
            />
            <input
              type="text"
              placeholder="Your Company Name"
              className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:border-[#2B4DFF] bg-white"
            />
            <textarea
              rows={4}
              placeholder="Write Your Message Here"
              className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:border-[#2B4DFF] bg-white"
            ></textarea>

            <button
              type="submit"
              className="w-fit bg-[#2B4DFF] hover:bg-[#0A165E] text-white font-semibold px-10 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Send Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
