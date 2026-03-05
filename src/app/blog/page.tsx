import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { blogPosts } from "@/lib/mock-data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Blog & Insights | Aura",
  description: "Expert insights, market research, and analysis for modern investors.",
};

export default function BlogIndex() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 md:pt-48 md:pb-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
              Insights & Analysis
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Expert perspectives on market trends, investment strategies, and the future of finance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.id} className="group flex flex-col h-full">
                <Card className="flex flex-col h-full bg-background border border-border overflow-hidden hover:border-foreground/20 transition-colors duration-300">
                  <div className="relative h-64 w-full overflow-hidden bg-muted">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>
                  <CardContent className="flex flex-col flex-1 p-6 md:p-8">
                    <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>

                    <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 leading-tight group-hover:text-primary/80 transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-muted-foreground line-clamp-3 mb-8 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                      <div className="flex items-center gap-3">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden bg-muted">
                          <Image
                            src={post.authorImage}
                            alt={post.author}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <span className="text-sm font-medium text-foreground">{post.author}</span>
                      </div>

                      <div className="text-foreground group-hover:translate-x-1 transition-transform">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
