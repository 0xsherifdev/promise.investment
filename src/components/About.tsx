"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export function About() {
  const { title, description, image } = siteData.about;

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={image!}
                alt="About us"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-stone-900/10 mix-blend-multiply" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <Card className="border-none shadow-none bg-transparent overflow-hidden">
              <CardContent className="p-0">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-foreground">
                  {title}
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                  {description}
                </p>

                {/* Visual statistics or key points */}
                <div className="grid grid-cols-2 gap-6 pt-8 border-t border-border/50">
                  <div>
                    <h4 className="text-4xl font-bold text-foreground mb-2">$2B+</h4>
                    <p className="text-sm text-muted-foreground font-medium">Assets Managed</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-bold text-foreground mb-2">15k+</h4>
                    <p className="text-sm text-muted-foreground font-medium">Active Investors</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
