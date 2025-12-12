"use client";

interface GoogleMapProps {
  embedUrl?: string;
}

export default function GoogleMap({
  embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.563649251355!2d-84.28995078478714!3d34.08961888060251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f596c9a2a5c4d9%3A0x67b1b4c5480d0e7b!2s210%20Stonebrier%20Way%2C%20Alpharetta%2C%20GA%2030004%2C%20USA!5e0!3m2!1sen!2sin!4v1696839112345!5m2!1sen!2sin",
}: GoogleMapProps) {
  return (
    <div className="relative w-full h-[900px] mt-[-300px] z-1 md:h-[850px] overflow-hidden">
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      {/* Optional overlay for gradient or dark tint */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A165E]/10 to-transparent pointer-events-none"></div>
    </div>
  );
}
