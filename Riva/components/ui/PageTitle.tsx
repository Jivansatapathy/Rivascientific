"use client";

import HeadingIcon from "@/components/ui/HeadingIcon";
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

interface PageTitleProps {
  title: string;
  breadcrumb?: {
    parent?: string;
    current: string;
  };
  background?: string;
  description?: string;
}

export default function PageTitle({
  title,
  breadcrumb = { parent: "Home", current: title },
  background = "/images/contact-bg.jpg",
  description,
}: PageTitleProps) {
  const isMobile = useIsMobile();
  return (
    <section
      className="relative w-full flex items-center bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${background})` }}
    >

      {/* Content */}
      <div className="relative z-10 w-full px-[5%] py-[8%]">
        <h1 
            className="font-bold font-size-[60px]"
            style={{
                fontSize: isMobile ? '30px' : '60px',
            }}
        >
            {title}
        </h1>

        {description && (
          <div className="pb-[40px]">
          <span 
              className="max-w-3xl mt-4 pb-[30px] text-gray-200"
              style={{
                  fontSize: isMobile ? '16px' : '17px',
              }}
          >
            {description}
          </span>
          </div>
        )}

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-gray-300 text-sm">
          <span className="">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
          </span>
          <span className="capitalize text-medium">{breadcrumb.parent}</span>
          <span className="text-gray-400 text-medium">/</span>
          <span className="text-white text-medium">{breadcrumb.current}</span>
        </div>
      </div>
    </section>
  );
}
