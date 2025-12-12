"use client";

import { useState } from "react";
import HeadingIcon from "@/components/ui/HeadingIcon";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";

const defaultFaqData = {
  title: "Frequently Asked Questions",
  subtitle: "FAQs",
  description: "Get answers to common questions about our services.",
  items: [],
};

interface MobileGameFAQProps {
  data?: {
    title?: string;
    subtitle?: string;
    description?: string;
    items?: Array<{
      question: string;
      answer: string;
    }>;
  };
}

export default function MobileGameFAQ({ data }: MobileGameFAQProps = {}) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  // Use provided data or fallback to default
  const faqData = data && data.items && data.items.length > 0 
    ? {
        title: data.title || defaultFaqData.title,
        subtitle: data.subtitle || defaultFaqData.subtitle,
        description: data.description || defaultFaqData.description,
        items: data.items,
      }
    : defaultFaqData;

  // Don't render if no FAQ items
  if (!faqData.items || faqData.items.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20 bg-[#f9fbff] overflow-hidden">
      <div className="w-full max-w-[2400px] mx-auto overflow-visible box-border px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%]">
        <div className="flex flex-col md:flex-col lg:flex-row items-start gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-16 3xl:gap-20 box-border w-full">
        {/* LEFT SIDE - TEXT CONTENT */}
        <div className="flex-1 w-full min-w-0">
          {/* Header Banner */}
          <div className="flex items-center gap-2 mb-4 md:mb-6 flex-wrap">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg px-3 py-1 bg-[#2B4DFF] text-white rounded whitespace-nowrap">
              {faqData.subtitle}
            </h4>
            <HeadingIcon
              width={47}
              height={13}
              color="#2B4DFF"
              className="rotate-180"
            />
          </div>
          <h2 className="text-[24px] md:text-[32px] md:leading-[40px] lg:text-[2.5rem] font-extrabold text-[#0A165E] leading-tight mb-4 md:mb-5 lg:mb-4 break-words">
            {faqData.title}
          </h2>
          {faqData.description && (
            <p className="text-gray-600 text-base md:text-[16px] lg:text-lg leading-relaxed mb-6 md:mb-7 lg:mb-8 break-words">
              {faqData.description}
            </p>
          )}

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#2B4DFF] hover:bg-[#0A165E] text-white font-semibold px-6 py-3 md:px-7 md:py-3.5 lg:px-8 lg:py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-sm md:text-[15px] lg:text-base whitespace-nowrap"
          >
            Contact Us →
          </Link>
        </div>

        {/* RIGHT SIDE - ACCORDION */}
        <div className="flex-1 w-full min-w-0 bg-white rounded-2xl shadow-md p-5 md:p-6 lg:p-8 overflow-hidden">
          {faqData.items.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 last:border-none">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-start py-3 md:py-3.5 lg:py-4 text-left gap-3 min-w-0"
              >
                <h4
                  className={`text-base md:text-[17px] lg:text-lg font-semibold transition-colors flex-1 min-w-0 break-words ${
                    openIndex === index ? "text-[#2B4DFF]" : "text-[#0A165E]"
                  }`}
                >
                  {faq.question}
                </h4>
                {openIndex === index ? (
                  <Minus size={18} className="text-[#2B4DFF] flex-shrink-0 md:w-5 md:h-5 lg:w-5 lg:h-5 mt-0.5" />
                ) : (
                  <Plus size={18} className="text-[#0A165E] flex-shrink-0 md:w-5 md:h-5 lg:w-5 lg:h-5 mt-0.5" />
                )}
              </button>

              {openIndex === index && (
                <div className="pb-4 md:pb-5 lg:pb-6 pl-1 pr-2 text-gray-600 text-sm md:text-[15px] lg:text-[16px] leading-relaxed break-words">
                  <p className="break-words" style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

