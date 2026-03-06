export const siteData = {
  hero: {
    headline: "Invest with confidence and absolute clarity",
    subheading: "Aura provides secure investments, intelligent portfolio tracking, and expert insights for the modern investor looking to build long term wealth.",
    cta: "Start Investing Today",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop", // Abstract data/finance visual
  },
  trust: {
    statement: "Trusted by forward thinking investors and industry leaders worldwide",
    logos: [
      { name: "Acme Corp", src: "https://placehold.co/150x50/f5f5f4/1c1917?text=ACME+CORP" },
      { name: "Global Tech", src: "https://placehold.co/150x50/f5f5f4/1c1917?text=GLOBAL+TECH" },
      { name: "Ventures Inc", src: "https://placehold.co/150x50/f5f5f4/1c1917?text=VENTURES+INC" },
      { name: "Nexus Partners", src: "https://placehold.co/150x50/f5f5f4/1c1917?text=NEXUS+PARTNERS" },
    ]
  },
  about: {
    title: "Who We Are",
    description: "At Aura, we believe that building wealth should be transparent, secure, and accessible. We combine deep financial expertise with intuitive technology to offer investment opportunities that were once reserved for the few. Our mission is to empower individuals to achieve financial independence through informed and strategic investing.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" // Professional meeting/architecture
  },
  features: {
    title: "Everything you need to grow your wealth",
    items: [
      {
        title: "Secure Investments",
        description: "Institutional grade security ensures your assets and personal data are protected at all times.",
        icon: "Shield",
      },
      {
        title: "Portfolio Tracking",
        description: "Monitor your performance in real time with our intuitive and comprehensive dashboard.",
        icon: "BarChart3",
      },
      {
        title: "Expert Insights",
        description: "Gain access to exclusive market research, analysis, and strategic advice from financial veterans.",
        icon: "Lightbulb",
      },
      {
        title: "Transparent Reporting",
        description: "Clear, understandable fee structures and performance metrics with no hidden costs.",
        icon: "FileText",
      }
    ]
  },
  howItWorks: {
    title: "How It Works",
    steps: [
      {
        number: "01",
        title: "Create your account",
        description: "Sign up in minutes and securely verify your identity to access our platform.",
      },
      {
        number: "02",
        title: "Explore opportunities",
        description: "Browse curated investment options tailored to your financial goals and risk tolerance.",
      },
      {
        number: "03",
        title: "Invest and track",
        description: "Fund your account, build your portfolio, and watch your wealth grow over time.",
      }
    ]
  },
  testimonials: {
    title: "What our investors say",
    items: [
      {
        quote: "Aura has completely transformed how I manage my investments. The platform is intuitive, and the transparency is refreshing.",
        author: "Sarah Jenkins",
        role: "Angel Investor",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop" // Professional woman
      },
      {
        quote: "The level of insight and the quality of the opportunities on this platform are unmatched. It feels like having a private wealth manager.",
        author: "Marcus Chen",
        role: "Technology Executive",
        image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=600&auto=format&fit=crop" // Professional man
      },
      {
        quote: "I appreciate the clean interface and the straightforward reporting. No jargon, just clear performance metrics.",
        author: "Elena Rodriguez",
        role: "Small Business Owner",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop" // Professional woman
      }
    ]
  },
  cta: {
    headline: "Ready to elevate your portfolio?",
    subheading: "Join thousands of investors who trust Aura to build their financial future.",
    buttonText: "Create Free Account"
  }
};

export const blogPosts = [
  {
    id: "1",
    slug: "understanding-market-cycles",
    title: "Understanding Market Cycles for Long Term Growth",
    excerpt: "Learn how to identify and navigate different economic phases to protect and grow your investment portfolio.",
    date: "October 12, 2023",
    author: "James Wilson",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop",
    content: `
      Navigating the financial markets requires a deep understanding of market cycles. These cycles are driven by a complex interplay of economic indicators, corporate earnings, and investor psychology. By recognizing the current phase of the market, investors can make more informed decisions and position their portfolios for long term growth.

      The four main phases of a market cycle are accumulation, mark up, distribution, and mark down. During the accumulation phase, smart money begins to buy assets at undervalued prices. This is followed by the mark up phase, where the broader public catches on, and prices rise significantly.

      Eventually, the market reaches the distribution phase, characterized by increased volatility and a transition from buyers to sellers. Finally, the mark down phase occurs as prices decline, leading back to a new accumulation phase.

      Understanding these patterns helps investors avoid emotional decision making. Instead of panic selling during a mark down, informed investors might see it as an opportunity to accumulate quality assets at a discount.
    `
  },
  {
    id: "2",
    slug: "diversification-strategy",
    title: "The Modern Approach to Portfolio Diversification",
    excerpt: "Why traditional stock and bond splits might not be enough in today's complex financial landscape.",
    date: "November 05, 2023",
    author: "Elena Rodriguez",
    authorImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    content: `
      For decades, the standard advice for portfolio diversification was a simple split between stocks and bonds. However, in today's interconnected and rapidly evolving financial landscape, this traditional approach may no longer provide optimal protection against volatility.

      Modern diversification requires a more nuanced strategy. It involves allocating capital across a wider range of asset classes, including real estate, commodities, private equity, and even digital assets. Furthermore, geographic diversification is crucial to mitigate country specific risks.

      The goal is to find assets with low correlation to one another. When one asset class is underperforming, another might be thriving, thereby stabilizing the overall portfolio return.

      At Aura, we provide access to a diverse range of investment opportunities, allowing our users to build resilient portfolios designed to weather various economic conditions.
    `
  },
  {
    id: "3",
    slug: "tech-trends-in-finance",
    title: "Emerging Technologies Shaping the Future of Finance",
    excerpt: "An overview of how artificial intelligence and blockchain are transforming investment strategies.",
    date: "December 18, 2023",
    author: "Marcus Chen",
    authorImage: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=150&auto=format&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=1200&auto=format&fit=crop",
    content: `
      The financial industry is undergoing a profound transformation driven by rapid technological advancements. Artificial intelligence and blockchain are at the forefront of this revolution, reshaping how investments are analyzed, executed, and managed.

      Artificial intelligence is empowering investors with predictive analytics and sophisticated risk assessment tools. Machine learning algorithms can analyze vast amounts of data in real time, identifying patterns and opportunities that human analysts might miss.

      Simultaneously, blockchain technology is introducing unprecedented levels of transparency and efficiency to financial transactions. Smart contracts automate complex processes, while tokenization is democratizing access to traditionally illiquid assets like real estate and fine art.

      Embracing these technologies is no longer optional for forward thinking investors. They represent the new frontier of wealth generation and portfolio management.
    `
  }
];
