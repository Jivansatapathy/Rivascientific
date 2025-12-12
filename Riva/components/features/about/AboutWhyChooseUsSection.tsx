"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface AccordionItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface AboutWhyChooseUsSectionProps {
  subtitle: string;
  title: string;
  titleAccent: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  accordionItems: AccordionItem[];
}

export default function AboutWhyChooseUsSection({
  subtitle,
  title,
  titleAccent,
  description,
  buttonText,
  buttonLink,
  accordionItems,
}: AboutWhyChooseUsSectionProps) {
  const [openId, setOpenId] = useState<string>(accordionItems[0]?.id || "");

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? "" : id);
  };

  return (
    <section className="home1-why-choose-us-section">
      <div className="home1-why-choose-us-container">
        <div className="home1-why-choose-us-content">
          <div className="home1-why-choose-us-left">
            <div className="home1-why-choose-us-header">
              <span className="home1-why-choose-us-subtitle">{subtitle}</span>
              <h2 className="home1-why-choose-us-title">
                {title} <span className="home1-why-choose-us-title-accent">{titleAccent}</span>
              </h2>
              <p className="home1-why-choose-us-description">{description}</p>
            </div>
            <Link href={buttonLink} className="home1-why-choose-us-button">
              {buttonText}
              <svg viewBox="0 0 32 32" width="20" height="20" fill="currentColor">
                <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z" />
              </svg>
            </Link>
          </div>
          <div className="home1-why-choose-us-right">
            {accordionItems.map((item) => (
              <div key={item.id} className="home1-why-choose-us-accordion-item">
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="home1-why-choose-us-accordion-button"
                  aria-expanded={openId === item.id}
                >
                  <div className="home1-why-choose-us-accordion-icon">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={24}
                      height={24}
                      className="home1-why-choose-us-icon-img"
                    />
                  </div>
                  <div className="home1-why-choose-us-accordion-title-wrapper">
                    <h5 className="home1-why-choose-us-accordion-title">{item.title}</h5>
                  </div>
                  <div className="home1-why-choose-us-accordion-arrow">
                    {openId === item.id ? (
                      <svg viewBox="0 0 32 32" width="20" height="20" fill="#2B4DFF">
                        <path d="M26.29,20.29,18,28.59V0H16V28.59L7.71,20.29,6.29,21.71l10,10a1,1,0,0,0,1.41,0l10-10Z"></path>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 32 32" width="20" height="20" fill="#1a1a1a">
                        <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z"></path>
                      </svg>
                    )}
                  </div>
                </button>
                {openId === item.id && (
                  <div className="home1-why-choose-us-accordion-body">
                    <div className="home1-why-choose-us-accordion-content">
                      <p>{item.description}</p>
                    </div>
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

