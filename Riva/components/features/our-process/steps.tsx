"use client";

import Image from "next/image";
import { recruitmentProcessSteps, lifeScienceProcessSteps } from "@/data/pages/our-process";

interface ProcessSectionProps {
  title: string;
  steps: typeof recruitmentProcessSteps;
}

function ProcessSection({ title, steps }: ProcessSectionProps) {
  return (
    <div className="mb-20">
      <h2 className="text-3xl md:text-4xl font-bold text-[#0A165E] mb-12 text-center">
        {title}
      </h2>
      <div className="space-y-16">
        {steps.map((step, index) => {
          // Alternate layout: odd steps (1, 3, 5) have image on left, even steps (2, 4, 6) have content on left
          const isOdd = (index + 1) % 2 === 1;
          
          return (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              {/* Content Section */}
              <div className={`w-full md:w-1/2 ${isOdd ? 'md:order-2' : 'md:order-1'}`}>
                <div className="text-blue-600 font-bold text-sm mb-2">
                  {step.step}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#0A165E] mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {step.description}
                </p>
                {step.points && step.points.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-[#0A165E] mb-3">
                      {step.coverTitle}:
                    </h4>
                    <ul className="space-y-2">
                      {step.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                          <span className="text-blue-600 mt-1">✓</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              
              {/* Image Section */}
              {step.image && (
                <div className={`w-full md:w-1/2 relative h-64 md:h-96 rounded-lg overflow-hidden ${isOdd ? 'md:order-1' : 'md:order-2'}`}>
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Steps() {
  return (
    <section className="w-full bg-white py-16 px-[5%]">
      <div className="max-w-7xl mx-auto">
        <ProcessSection 
          title="Recruitment Process" 
          steps={recruitmentProcessSteps} 
        />
        <ProcessSection 
          title="Life Science Process" 
          steps={lifeScienceProcessSteps} 
        />
      </div>
    </section>
  );
}

