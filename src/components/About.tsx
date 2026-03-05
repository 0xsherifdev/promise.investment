"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const { title, description } = siteData.about;

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <Card className="border-none shadow-none bg-muted/50 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-foreground">
                {title}
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                {description}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
