"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { siteData } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export function CallToAction() {
  const { headline, subheading, buttonText } = siteData.cta;

  return (
    <section id="cta" className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full bg-background/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            {headline}
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 leading-relaxed max-w-xl mx-auto">
            {subheading}
          </p>
          <Link href="#">
            <Button size="lg" className="bg-background text-foreground hover:bg-background/90 text-base font-semibold px-8 py-6 h-14">
              {buttonText}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
