"use client";

import { useIsMobile } from "@/hooks/useIsMobile";
import HeadingIcon from "@/components/ui/HeadingIcon";

// Shared input className to avoid duplication - Added 2xl/3xl font sizes
const inputClassName = "wpcf7-form-control wpcf7-text wpcf7-validates-as-required w-full rounded-[10px] px-4 md:px-5 2xl:px-6 3xl:px-7 text-white placeholder:text-[#8292C9] focus:border-[#15F5FF] focus:outline-none h-12 text-[15px] leading-6 bg-[#ffffff08] border border-[#0cf1f717] md:h-14 md:text-[17px] md:leading-[27px] 2xl:h-16 2xl:text-[18px] 2xl:leading-[30px] 3xl:h-[68px] 3xl:text-[19px] 3xl:leading-[32px]";
const emailInputClassName = "wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email w-full rounded-[10px] px-4 md:px-5 2xl:px-6 3xl:px-7 text-white placeholder:text-[#8292C9] focus:border-[#15F5FF] focus:outline-none h-12 text-[15px] leading-6 bg-[#ffffff08] border border-[#0cf1f717] md:h-14 md:text-[17px] md:leading-[27px] 2xl:h-16 2xl:text-[18px] 2xl:leading-[30px] 3xl:h-[68px] 3xl:text-[19px] 3xl:leading-[32px]";

// ✅ Default locations data
const defaultLocations = [
  {
    city: "Canada",
    address: "407 Boul St-Laurent #800, Montréal, QC H2Y 2Y5.",
    email: "",
    phone: "",
  },
  {
    city: "USA",
    address: "6065 Roswell Rd, #450 Atlanta, GA 30328.",
    email: "",
    phone: "",
  },
  {
    city: "India",
    address: "304-305, Shivalik Shilp, Iscon Cross Road, Ahmedabad.",
    email: "",
    phone: "",
  },
  {
    city: "Germany",
    address: "Ida-Dehmel-Ring73, HAUS OST,EG,Wohnung 0.1 68309 – Mannheim, Germany.",
    email: "",
    phone: "",
  },
  {
    city: "Australia",
    address: "SUITE 2.15, 29-31 Lexington Drive Bella Vista, New South Wales 2153.",
    email: "",
    phone: "",
  },
];

const defaultTitleWords = ["Let's", "build", "a", "safer", "digital", "world", "together", "your", "security"];

// ✅ Define prop interfaces for dynamic content
interface Location {
  city: string;
  address: string;
  email: string;
  phone: string;
}

interface ContactSectionProps {
  data?: {
    subtitle?: string;
    titleWords?: string[];
    description?: string;
    locations?: Location[];
  };
}

export default function ContactSection({ data }: ContactSectionProps = {}) {
  // ✅ Use provided data or fallback to defaults
  const locations = data?.locations || defaultLocations;
  const titleWords = data?.titleWords || defaultTitleWords;
  const subtitle = data?.subtitle || "Contact Us";
  const description = data?.description || "Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Ut finibus nisl mi, sed venenatis lectus into congue at semper tellus consectetur";

  const isMobile = useIsMobile();
  
  return (
    <section className={`relative w-full ${isMobile ? 'pt-5' : 'pt-10'} pb-10 md:pb-12 lg:pb-16 xl:pb-20 bg-[#f5f6f7] overflow-hidden`}>
      {/* Background Image with reduced opacity */}
      <div className="absolute inset-0 bg-[url('/assets/home/map_home.png')] bg-cover bg-center bg-no-repeat opacity-[0.08]"></div>

      <div className="relative z-10 w-full max-w-[2400px] mx-auto overflow-visible box-border px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%]">
        {/* Main Container - Following WhyChooseUs structure */}
        <div className="flex flex-col lg:flex-row items-stretch gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-16 3xl:gap-20 box-border w-full">
          {/* Left Section - Following WhyChooseUs structure */}
          <div className="w-full md:w-full lg:flex-1 flex flex-col gap-4 md:gap-5 lg:gap-6 2xl:gap-8 3xl:gap-10 box-border overflow-visible">
            {/* Heading Section */}
            <div className="prelements-heading default left">
              <div className="title-inner">
                {/* Header Banner */}
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <HeadingIcon width={47} height={13} color="#2B4DFF" />
                  <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg 2xl:text-xl 3xl:text-[22px] px-3 py-1 bg-[#2B4DFF] text-white rounded">
                    {subtitle}
                  </h4>
                  <HeadingIcon
                    width={47}
                    height={13}
                    color="#2B4DFF"
                    className="rotate-180"
                  />
                </div>
                <h2
                  className="title rs-split-text-enable split-in-fade mt-3 md:mt-4 text-[28px] leading-[34px] md:text-[42px] md:leading-[50px] 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px] font-bold tracking-[-1px] text-[#0A165E] font-['Space_Grotesk',sans-serif] font-[700] [perspective:400px]"
                >
                  {titleWords.map((word, wordIndex) => (
                    <div key={wordIndex} className="relative inline-block">
                      {word.split("").map((letter, letterIndex) => (
                        <div
                          key={letterIndex}
                          className="relative inline-block text-[#0A165E] opacity-100 translate-x-0 translate-y-0"
                        >
                          {letter}
                        </div>
                      ))}
                      {wordIndex < titleWords.length - 1 && (
                        <span className="inline-block">&nbsp;</span>
                      )}
                    </div>
                  ))}
                </h2>
                <div className="desc mt-4 md:mt-5">
                  <p className="text-sm md:text-base 2xl:text-[17px] 3xl:text-[18px] leading-6 md:leading-7 2xl:leading-[30px] 3xl:leading-[32px] text-[#5F6686]">
                    {description}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Boxes - 2x2 Grid */}
            <div className="grid grid-cols-1 gap-4 md:gap-6 sm:grid-cols-2">
              {locations.map((location) => (
                <div key={location.city} className="rs-contact-box">
                  <div className="address-item boxstyle1 space-y-2">
                    <div className="address-icon icon_1"></div>
                    <div className="address-text">
                      <div className="text">
                        <span className="label block font-semibold text-[#0A165E] text-lg md:text-[24px] 2xl:text-[28px] 3xl:text-[32px] font-[700] md:leading-[32px] 2xl:leading-[36px] 3xl:leading-[40px] leading-[26px] tracking-[-0.5px] mb-3 md:mb-4">
                          {location.city}
                        </span>
                        <span className="des block leading-5 md:leading-6 2xl:leading-7 3xl:leading-8 text-sm md:text-base 2xl:text-[17px] 3xl:text-[18px] text-[#585B6F] font-normal md:font-[400] break-words overflow-wrap-anywhere">
                          {location.address}
                          {location.email && (
                            <>
                              <br />
                              {location.email}
                            </>
                          )}
                          {location.phone && (
                            <>
                              <br />
                              {location.phone}
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                    <span className="des-right-icon"></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section - Form - Following WhyChooseUs structure */}
          <div className="w-full lg:flex-1 flex flex-col box-border overflow-visible">
            <div className="flex w-full justify-center lg:justify-end">
              <div className="relative w-full md:max-w-[589px] lg:max-w-[589px] 2xl:max-w-[650px] 3xl:max-w-[700px]">
                <form
                  className="wpcf7-form init relative shadow-[0_35px_70px_rgba(6,14,78,0.6)] w-full min-h-auto bg-[#0A165E] border-t-[5px] border-t-[#0CF1F7] border-r-0 border-b-0 border-l-0 rounded-[10px] py-[30px] px-5 box-border flex flex-col justify-between md:min-h-[592px] md:pt-[55px] md:pb-[55px] md:pl-[50px] md:pr-[50px] 2xl:pt-[65px] 2xl:pb-[65px] 2xl:pl-[60px] 2xl:pr-[60px] 3xl:pt-[75px] 3xl:pb-[75px] 3xl:pl-[70px] 3xl:pr-[70px]"
                  aria-label="Contact form"
                  noValidate
                >
                  <div className="row flex flex-col gap-4 md:gap-5 lg:gap-5 2xl:gap-6 3xl:gap-7 flex-1">
                    {/* First Name and Last Name - Side by side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-5 2xl:gap-6 3xl:gap-7">
                      <div className="col-md-6 w-full contact-form-col-desktop box-border">
                        <p>
                          <span className="wpcf7-form-control-wrap" data-name="first-name">
                            <input
                              size={40}
                              maxLength={400}
                              className={inputClassName}
                              aria-required={true}
                              aria-invalid={false}
                              placeholder="First Name"
                              type="text"
                              name="first-name"
                            />
                          </span>
                        </p>
                      </div>
                      <div className="col-md-6 w-full contact-form-col-desktop box-border">
                        <p>
                          <span className="wpcf7-form-control-wrap" data-name="last-name">
                            <input
                              size={40}
                              maxLength={400}
                              className={inputClassName}
                              aria-required={true}
                              aria-invalid={false}
                              placeholder="Last Name"
                              type="text"
                              name="last-name"
                            />
                          </span>
                        </p>
                      </div>
                    </div>
                    
                    {/* Email - Full width */}
                    <div className="col-md-12 w-full contact-form-col-desktop box-border">
                      <p>
                        <span className="wpcf7-form-control-wrap" data-name="your-email">
                          <input
                            size={40}
                            maxLength={400}
                            className={emailInputClassName}
                            aria-required={true}
                            aria-invalid={false}
                            placeholder="Email"
                            type="email"
                            name="your-email"
                          />
                        </span>
                      </p>
                    </div>
                    
                    {/* Phone - Full width */}
                    <div className="col-md-12 w-full contact-form-col-desktop box-border">
                      <p>
                        <span className="wpcf7-form-control-wrap" data-name="phone-number">
                          <input
                            size={40}
                            maxLength={400}
                            className={inputClassName}
                            aria-required={true}
                            aria-invalid={false}
                            placeholder="Phone"
                            type="text"
                            name="phone-number"
                          />
                        </span>
                      </p>
                    </div>
                    <div className="col-md-12 w-full contact-form-col-desktop box-border">
                      <p>
                        <span className="wpcf7-form-control-wrap" data-name="your-message">
                          <textarea
                            cols={40}
                            rows={10}
                            maxLength={2000}
                            className="wpcf7-form-control wpcf7-textarea wpcf7-validates-as-required w-full rounded-[12px] px-4 md:px-5 2xl:px-6 3xl:px-7 py-3 md:py-4 2xl:py-5 3xl:py-6 h-[100px] text-[15px] leading-6 resize-none bg-[#ffffff08] border border-[#0cf1f717] text-white placeholder:text-[#8292C9] focus:border-[#15F5FF] focus:outline-none md:h-[120px] md:text-[17px] md:leading-[27px] 2xl:h-[140px] 2xl:text-[18px] 2xl:leading-[30px] 3xl:h-[160px] 3xl:text-[19px] 3xl:leading-[32px]"
                            aria-required={true}
                            aria-invalid={false}
                            placeholder="Write Your Message Here"
                            name="your-message"
                          ></textarea>
                        </span>
                      </p>
                      <div className="form-btn-area mt-5 2xl:mt-6 3xl:mt-7">
                        <p>
                          <input
                            className="wpcf7-form-control wpcf7-submit has-spinner w-full rounded-[12px] bg-[#15F4FF] py-3 md:py-4 2xl:py-5 3xl:py-6 text-sm md:text-base 2xl:text-lg 3xl:text-xl font-semibold text-[#001149] transition hover:bg-[#05CAE3] cursor-pointer"
                            type="submit"
                            value="Send Request"
                          />
                          <span className="wpcf7-spinner"></span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="wpcf7-response-output" aria-hidden="true"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
