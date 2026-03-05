"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/mock-data";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function HowItWorks() {
  const { title, steps } = siteData.howItWorks;

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-foreground"
          >
            {title}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              <Card className="h-full border-none shadow-none bg-transparent">
                <CardHeader className="px-0 pt-0 pb-4">
                  <div className="text-4xl md:text-6xl font-black text-muted-foreground/20 mb-4 select-none">
                    {step.number}
                  </div>
                  <CardTitle className="text-xl md:text-2xl font-bold text-foreground">
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[80%] right-[-20%] h-px bg-border z-[-1]" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
