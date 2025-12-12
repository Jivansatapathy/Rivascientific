"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface HireUnityCharactersProps {
  data: {
    images: string[];
  };
}

export default function HireUnityCharacters({ data }: HireUnityCharactersProps) {
  if (!data || !data.images?.length) return null;

  return (
    <section className="w-full bg-white pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {data.images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative w-full"
            >
              <div className="relative w-full aspect-square overflow-hidden">
                <Image
                  src={image}
                  alt={`Unity Character ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

