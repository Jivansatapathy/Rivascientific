"use client";

import { useState } from "react";
import Image from "next/image";
import HeadingIcon from "@/components/ui/HeadingIcon";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { ServicePage } from "@/data/servicesData";

interface ServicesFAQProps {
  data: ServicePage["faq"];
}

export default function ServicesFAQ({ data }: ServicesFAQProps) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!data || !data.items?.length) return null;

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  function formatFAQAnswer(answer: string): string {
    if (!answer) return "";

    // ✅ Decode any encoded HTML entities
    const decoded = answer
      .replace(/\\r\\n/g, "\n")
      .replace(/\\n/g, "\n");

    // ✅ If it's plain text (no HTML tags), replace line breaks with <br/>
    if (!/<\/?[a-z][\s\S]*>/i.test(decoded)) {
      return decoded.replace(/\n/g, "<br />");
    }

    // ✅ Otherwise, return as-is (for rich HTML content)
    return decoded;
  }


  return (
    <section className="w-full py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20 bg-[#f9fbff] overflow-hidden">
      <div className="w-full max-w-[2400px] mx-auto overflow-visible box-border px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%]">
        <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-16 3xl:gap-20 box-border w-full">
        {/* LEFT SIDE - TEXT CONTENT */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[var(--color-primary)] font-medium tracking-wide whitespace-nowrap">
              {data.subtitle || "FAQs"}
            </h4>
          </div>
          <h2 className="text-[2rem] md:text-[2.5rem] font-extrabold text-[#0A165E] leading-tight mb-4 break-words">
            {data.title || "Frequently Asked Questions"}
          </h2>
          {data.description && (
            <p className="text-gray-600 text-lg leading-relaxed mb-8 break-words">
              {data.description}
            </p>
          )}

          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 bg-[#2B4DFF] hover:bg-[#0A165E] text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap"
          >
            View Service Reviews →
          </Link>
        </div>

        {/* RIGHT SIDE - ACCORDION */}
        <div className="flex-1 min-w-0 bg-white rounded-2xl shadow-md p-8 overflow-hidden">
          {data.items.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 last:border-none">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-start py-4 text-left gap-3 min-w-0"
              >
                <h4
                  className={`text-lg font-semibold transition-colors flex-1 min-w-0 break-words ${openIndex === index ? "text-[#2B4DFF]" : "text-[#0A165E]"
                    }`}
                >
                  {faq.question}
                </h4>
                {openIndex === index ? (
                  <Minus size={20} className="text-[#2B4DFF] flex-shrink-0 mt-0.5" />
                ) : (
                  <Plus size={20} className="text-[#0A165E] flex-shrink-0 mt-0.5" />
                )}
              </button>

              {openIndex === index && (
                <div className="pb-6 pl-1 pr-2 text-gray-600 text-[16px] leading-relaxed break-words">
                  {faq.image && (
                    <div className="w-full overflow-hidden rounded-lg mb-4">
                      <Image
                        src={faq.image}
                        alt={faq.question}
                        width={500}
                        height={300}
                        className="w-full h-auto object-cover rounded-lg"
                      />
                    </div>
                  )}
                  {/* Render HTML safely */}
                  <div
                    className="prose prose-gray prose-headings:text-[#0A165E] prose-strong:text-[#0A165E] max-w-none break-words"
                    style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
                    dangerouslySetInnerHTML={{ __html: formatFAQAnswer(faq.answer) }}
                  />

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
