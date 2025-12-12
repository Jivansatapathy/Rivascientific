"use client";

import Image from "next/image";
import Link from "next/link";

interface AIPlatformSectionProps {
  label: string;
  title: string;
  description: string;
  exploreLink: string;
  exploreText: string;
  connectLink: string;
  connectText: string;
  largeImage: string;
  smallImage: string;
}

export default function AIPlatformSection({
  label,
  title,
  description,
  exploreLink,
  exploreText,
  connectLink,
  connectText,
  largeImage,
}: AIPlatformSectionProps) {
  return (
    <section
      className="ai-platform-section"
      style={{
        padding: "40px 0",   // ↓ reduced section height
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 15px",
        }}
      >
        <div
          className="ai-platform-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            alignItems: "center",
            justifyContent: "center",
            placeItems: "center",
          }}
        >
          {/* LEFT COLUMN */}
          <div
            className="ai-platform-text-column"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignSelf: "center",
            }}
          >
            <span className="ai-platform-label">{label}</span>

            <h2
              className="ai-platform-title"
              style={{ margin: "20px 0 10px" }}
            >
              {title}
            </h2>

            <p
              className="ai-platform-description"
              style={{ marginBottom: "25px" }}
            >
              {description}
            </p>

            <div
              className="ai-platform-ctas"
              style={{ display: "flex", gap: "20px", alignItems: "center" }}
            >
              <Link href={exploreLink} className="ai-platform-btn-explore">
                {exploreText}
              </Link>

              <Link
                href={connectLink}
                className="ai-platform-link-connect"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                {connectText}

                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 12L10 8L6 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div
            className="ai-platform-images-column"
            style={{
              width: "100%",
              maxWidth: "480px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              className="ai-platform-image-large"
              style={{
                width: "100%",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
              }}
            >
              <Image
                src={largeImage}
                alt="AI-powered talent discovery"
                width={600}
                height={470}
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
