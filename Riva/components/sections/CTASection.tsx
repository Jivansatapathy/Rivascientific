"use client";

import Link from "next/link";
import { ctaSection as defaultCtaSection } from "@/data/pages/home";

// ✅ Define prop interfaces for dynamic content
interface CTASectionProps {
  data?: {
    title?: string;
    buttonText?: string;
    buttonLink?: string;
    phoneLabel?: string;
    phoneNumber?: string;
    phoneLink?: string;
  };
}

export default function CTASection({ data }: CTASectionProps = {}) {
  // ✅ Use provided data or fallback to defaults
  const ctaSection = {
    title: data?.title || defaultCtaSection.title,
    buttonText: data?.buttonText || defaultCtaSection.buttonText,
    buttonLink: data?.buttonLink || defaultCtaSection.buttonLink,
    phoneLabel: data?.phoneLabel || defaultCtaSection.phoneLabel,
    phoneNumber: data?.phoneNumber || defaultCtaSection.phoneNumber,
    phoneLink: data?.phoneLink || defaultCtaSection.phoneLink,
  };

  // Replace newlines with spaces for proper rendering
  const title = ctaSection.title.replace(/\n/g, " ");

  return (
    <section
      className="w-full flex items-center justify-center relative pt-[50px] pb-[30px] lg:pt-0 lg:mb-[50px]"
      style={{
        backgroundColor: 'white'
      }}
    >
      {/* Blue Background - Halfway */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-[#F5F8FF] z-0" />
      {/* White Background - Bottom Half */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-white z-0" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%]">
        {/* Inner Container with Background */}
        <div
          className="relative rounded-2xl lg:rounded-3xl overflow-hidden py-8 px-5 lg:py-[60px] lg:px-20 bg-[#2b4dff]"
        >
          {/* Background Pattern */}
          <div
            className="absolute inset-0 opacity-30 bg-center bg-no-repeat bg-cover bg-[url('/assets/home/cta-shape.png')]"
          />

          {/* Content Container */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-between gap-6 lg:gap-5">
            {/* Heading Section */}
            <div className="flex-1 text-center lg:text-left">
              <div className="prelements-heading default">
                <div className="title-inner">
                  <h2 className="title font-bold text-[#FFFFFF] text-[24px] leading-[30px] sm:text-[28px] sm:leading-[34px] md:text-[32px] md:leading-[38px] lg:text-[42px] lg:leading-[50px] xl:text-[45px] xl:leading-[54px] 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px] tracking-[-1px] font-['Space_Grotesk',sans-serif]">
                    {title}
                  </h2>
                </div>
              </div>
            </div>

            {/* Right Side - Button and Contact */}
            <div className="flex flex-col lg:flex-row items-center lg:items-center gap-4 lg:gap-5 w-full lg:w-auto">
              {/* CTA Button */}
              <Link
  href={ctaSection.buttonLink}
  className="rs-button style1 inline-flex items-center justify-center gap-2 bg-[#0A165E] text-white px-6 py-3 lg:px-8 lg:py-4 text-sm lg:text-base font-semibold hover:bg-[#2B4DFF] transition-colors duration-300 shadow-lg hover:shadow-xl group whitespace-nowrap rounded-[10px] font-['Space_Grotesk',sans-serif] self-center lg:self-auto"
>
  <span>{ctaSection.buttonText}</span>
  <em className="inline-flex items-center">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width="20"
      height="20"
      fill="currentColor"
      className="group-hover:translate-x-1 transition-transform"
    >
      <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z"></path>
    </svg>
  </em>
</Link>


              {/* Icon Box - Contact Info */}
              <div className="rs-iconbox-area w-full lg:w-auto">
                <Link
                  href={ctaSection.phoneLink}
                  className="box-inner flex items-center justify-center lg:justify-start gap-3 lg:gap-4 text-white"
                >
                  <div className="icon-area w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="21"
                      viewBox="0 0 20 21"
                      fill="#0A165E"
                    >
                      <path d="M15.8147 12.407C15.4047 11.98 14.9101 11.7518 14.3859 11.7518C13.866 11.7518 13.3671 11.9758 12.9402 12.4028L11.6044 13.7344C11.4945 13.6752 11.3846 13.6202 11.2789 13.5653C11.1267 13.4892 10.983 13.4173 10.8604 13.3412C9.6091 12.5465 8.47196 11.5108 7.38132 10.1708C6.85291 9.50286 6.49782 8.94063 6.23995 8.36994C6.58659 8.0529 6.90786 7.72317 7.22068 7.40612C7.33905 7.28776 7.45741 7.16517 7.57577 7.0468C8.4635 6.15908 8.4635 5.00926 7.57577 4.12153L6.42173 2.96748C6.29068 2.83643 6.15541 2.70116 6.02859 2.56589C5.77495 2.3038 5.50863 2.03325 5.23386 1.77961C4.82381 1.37379 4.33345 1.1582 3.81772 1.1582C3.30199 1.1582 2.80317 1.37379 2.38045 1.77961C2.37622 1.78384 2.37622 1.78384 2.37199 1.78807L0.934715 3.23803C0.393623 3.77912 0.0850311 4.43857 0.0173946 5.20371C-0.0840601 6.43808 0.279486 7.5879 0.558487 8.34035C1.24331 10.1877 2.26631 11.8997 3.79236 13.7344C5.64391 15.9452 7.87168 17.6911 10.4165 18.9212C11.3888 19.382 12.6866 19.9273 14.1365 20.0203C14.2253 20.0246 14.3183 20.0288 14.4028 20.0288C15.3793 20.0288 16.1994 19.6779 16.842 18.9804C16.8462 18.972 16.8547 18.9677 16.8589 18.9593C17.0787 18.693 17.3323 18.452 17.5987 18.1941C17.7804 18.0208 17.9664 17.8391 18.1482 17.6488C18.5667 17.2134 18.7865 16.7061 18.7865 16.1862C18.7865 15.662 18.5625 15.159 18.1355 14.7362L15.8147 12.407ZM17.3281 16.8583C17.3239 16.8583 17.3239 16.8626 17.3281 16.8583C17.1632 17.0359 16.9942 17.1965 16.8124 17.3741C16.5376 17.6361 16.2586 17.9109 15.9965 18.2195C15.5696 18.6761 15.0665 18.8916 14.4071 18.8916C14.3437 18.8916 14.276 18.8916 14.2126 18.8874C12.9571 18.8071 11.7904 18.3167 10.9153 17.8982C8.52269 16.74 6.42173 15.0955 4.67586 13.0115C3.23436 11.2741 2.27054 9.66772 1.63222 7.94299C1.23908 6.8904 1.09535 6.0703 1.15876 5.29671C1.20103 4.80212 1.39126 4.39207 1.74213 4.04121L3.18363 2.59971C3.39077 2.40525 3.61058 2.29957 3.82618 2.29957C4.09249 2.29957 4.30809 2.46021 4.44336 2.59548C4.44759 2.59971 4.45181 2.60393 4.45604 2.60816C4.7139 2.84912 4.95909 3.09853 5.21695 3.36484C5.348 3.50012 5.48327 3.63539 5.61854 3.77489L6.77259 4.92894C7.22068 5.37703 7.22068 5.7913 6.77259 6.2394C6.65 6.36199 6.53163 6.48458 6.40904 6.60294C6.05395 6.96649 5.71577 7.30467 5.348 7.6344C5.33954 7.64285 5.33109 7.64708 5.32686 7.65553C4.96331 8.01908 5.03095 8.37417 5.10704 8.61513C5.11127 8.62781 5.1155 8.64049 5.11972 8.65317C5.41986 9.38026 5.84259 10.0651 6.48514 10.8809L6.48936 10.8852C7.65609 12.3225 8.88623 13.4427 10.2432 14.3008C10.4165 14.4107 10.5941 14.4995 10.7631 14.584C10.9153 14.6601 11.0591 14.732 11.1816 14.8081C11.1986 14.8165 11.2155 14.8292 11.2324 14.8377C11.3761 14.9095 11.5114 14.9434 11.6509 14.9434C12.0017 14.9434 12.2216 14.7235 12.2934 14.6517L13.7391 13.206C13.8829 13.0622 14.1112 12.8889 14.3775 12.8889C14.6396 12.8889 14.8552 13.0538 14.9862 13.1975C14.9904 13.2017 14.9904 13.2017 14.9947 13.206L17.3239 15.5352C17.7593 15.9664 17.7593 16.4102 17.3281 16.8583Z"></path>
                      <path d="M10.8096 4.76393C11.9171 4.94993 12.9232 5.47412 13.7264 6.2773C14.5296 7.08048 15.0496 8.08658 15.2398 9.19412C15.2863 9.47312 15.5272 9.66758 15.802 9.66758C15.8358 9.66758 15.8654 9.66335 15.8992 9.65912C16.2121 9.6084 16.4192 9.31249 16.3685 8.99967C16.1402 7.65962 15.5061 6.43794 14.5381 5.46989C13.57 4.50184 12.3483 3.86775 11.0083 3.63948C10.6955 3.58875 10.4038 3.79589 10.3488 4.10448C10.2939 4.41307 10.4968 4.71321 10.8096 4.76393Z"></path>
                      <path d="M19.9914 8.83526C19.6152 6.62862 18.5752 4.62066 16.9773 3.02275C15.3794 1.42484 13.3715 0.384928 11.1648 0.00870037C10.8562 -0.0462543 10.5645 0.16511 10.5096 0.473701C10.4589 0.78652 10.666 1.0782 10.9788 1.13316C12.9487 1.46711 14.7453 2.40134 16.1741 3.82594C17.603 5.25476 18.533 7.05135 18.8669 9.02126C18.9134 9.30026 19.1544 9.49472 19.4292 9.49472C19.463 9.49472 19.4926 9.49049 19.5264 9.48626C19.835 9.43976 20.0463 9.14385 19.9914 8.83526Z"></path>
                    </svg>
                  </div>

                  <div className="text-area">
                    <h5 className="title font-bold text-white/80 mb-1 text-xs lg:text-sm 2xl:text-base 3xl:text-lg leading-[20px] lg:leading-[26px] 2xl:leading-[28px] 3xl:leading-[30px] tracking-[-0.5px] font-['Space_Grotesk',sans-serif]">
                      {ctaSection.phoneLabel}
                    </h5>
                    <p className="desc text-[#FFFFFF] text-[15px] lg:text-[17px] 2xl:text-[18px] 3xl:text-[19px] leading-[22px] lg:leading-[27px] 2xl:leading-[30px] 3xl:leading-[32px] font-bold font-['Space_Grotesk',sans-serif]">
                      {ctaSection.phoneNumber}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
