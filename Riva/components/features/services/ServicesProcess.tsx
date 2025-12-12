"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Navigation2Icon } from "lucide-react";
import HeadingIcon from "@/components/ui/HeadingIcon";
import { ServicePage } from "@/data/servicesData";

interface ServicesProcessProps {
  data: ServicePage["process"];
}

export default function ServicesProcess({ data }: ServicesProcessProps) {
  const [activeStep, setActiveStep] = useState(0);

  if (!data || !data.steps?.length) return null;

  return (
    <section className="relative w-full bg-[#f7f9ff] py-20 px-[5%] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-10">
        <div className="flex items-center gap-2 justify-center">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <motion.h4
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-[var(--color-primary)] font-medium tracking-wide"
            >
              How We Work
            </motion.h4>
            <HeadingIcon
              width={47}
              height={13}
              color="#2B4DFF"
              className="rotate-180"
            />
          </div>
        {/* ===== Header ===== */}
        <div className="text-center max-w-3xl mx-auto">
          

          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A165E] ">
            {data.title || "Our Game Development Process"}
          </h2>

        </div>

        <div className="text-center max-w-3xl mx-auto">

          <p className="text-[14px] md:text-[17px] text-gray-600 leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* ===== Steps Navigation ===== */}
        <div className="w-full max-w-6xl relative">
          <div className="flex items-center justify-between flex-wrap md:flex-nowrap gap-6">
            {data.steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setActiveStep(index)}
                className={`relative flex flex-col items-center text-center cursor-pointer transition-all duration-300 flex-1 ${
                  activeStep === index ? "text-[#2b4dff]" : "text-gray-600"
                }`}
              >
                {/* Step Box */}
                <div
                  className={`w-28 h-28 flex flex-col items-center justify-center rounded-2xl border transition-all duration-300 ${
                    activeStep === index
                      ? "bg-[#2b4dff] text-white shadow-lg border-[#2b4dff]"
                      : "bg-white border-gray-200 hover:border-[#2b4dff]"
                  }`}
                >
                  {step.icon ? (
                    <Image
                      src={step.icon}
                      alt={step.name}
                      width={45}
                      height={45}
                      // className={`object-contain mb-2 ${
                      //   activeStep === index ? "brightness-0 invert" : ""
                      // }`}
                      className="object-contain mb-2"
                    />
                  ) : (
                    <span className="text-3xl mb-2">⚙️</span>
                  )}
                  <p className="text-sm font-semibold">
                    Step {step.step || index + 1}
                  </p>
                </div>

                {/* Arrow Between Steps */}
                {index < data.steps.length - 1 && (
                  <div className="absolute top-1/2 right-0 translate-x-1/2 hidden md:flex">
                    <Navigation2Icon
                      size={24}
                      className="text-[#2b4dff]/70 rotate-90 transition-transform duration-200"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-[#2b4dff]/10 -z-10" />
        </div>

        {/* ===== Active Step Content ===== */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-6xl bg-white rounded-2xl shadow-lg p-10 border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-center text-[#2b4dff] mb-4">
            Step {data.steps[activeStep].step}:{" "}
            <span className="text-[#0A165E]">
              {data.steps[activeStep].name}
            </span>
          </h3>
          <p className="text-gray-700 text-[16px] leading-relaxed">
            {data.steps[activeStep].description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
