"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteData } from "@/lib/mock-data";

export function Trust() {
  const { statement, logos } = siteData.trust;

  return (
    <section className="py-12 border-y border-border bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-8"
        >
          {statement}
        </motion.p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative h-12 w-32 md:w-40 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                fill
                style={{ objectFit: 'contain' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
