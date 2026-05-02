import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, MapPin, Tag, Key, Shield, Star, ArrowRight, ChevronRight, Home as HomeIcon, Building, Mountain, Hotel, Trees, Plus, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { heroImg, avatar1Img, avatar2Img, avatar3Img } from "@/assets/images";
import { useRecentlyViewed } from "@/context/RecentlyViewedContext";

const SEARCH_TABS = [
  { id: "sale", label: "Buy a Home", icon: Tag },
  { id: "rent", label: "Rent", icon: Key },
  { id: "sell", label: "List My Property", icon: Plus },
] as const;

const CITY_SUGGESTIONS = ["Malibu", "New York", "Miami", "Aspen", "Jackson Hole", "Boston", "San Diego", "Chicago"];

const STATS = [
  { value: 2400, suffix: "+", label: "Properties Listed" },
  { value: 1800, suffix: "+", label: "Happy Clients" },
  { value: 48, suffix: "", label: "Cities Covered" },
  { value: 4.2, suffix: "B", prefix: "$", label: "In Completed Sales" },
];

const HOW_IT_WORKS = [
  { icon: Search, step: "01", title: "Search & Filter", desc: "Use our easy filters to find exactly what you're looking for — by location, price, size, and type." },
  { icon: HomeIcon, step: "02", title: "Explore Properties", desc: "Browse photos, read descriptions, and see every detail before you decide to visit." },
  { icon: MapPin, step: "03", title: "Contact the Owner", desc: "Message the owner directly, schedule a viewing, or make an offer — all from one place." },
  { icon: Shield, step: "04", title: "Move with Confidence", desc: "Our team guides you through every step until you have the keys in hand." },
];

const TESTIMONIALS = [
  { name: "Sarah Mitchell", role: "Bought a home in Malibu", text: "PropVault made finding our dream home so easy. The listings are beautiful and the contact process is straightforward.", avatar: avatar1Img, rating: 5 },
  { name: "James Okonkwo", role: "Sold his penthouse in NYC", text: "I listed on Tuesday and had serious offers by Friday. The platform's reach is genuinely impressive.", avatar: avatar2Img, rating: 5 },
  { name: "Elena Vasquez", role: "Renting in Chicago", text: "Found my perfect apartment in one afternoon. The filters are precise and I knew exactly what I was getting.", avatar: avatar3Img, rating: 5 },
];

const PROPERTY_TYPES = [
  { icon: HomeIcon, label: "Houses", type: "house" },
  { icon: Building, label: "Apartments", type: "apartment" },
  { icon: Hotel, label: "Villas", type: "villa" },
  { icon: HomeIcon, label: "Penthouses", type: "penthouse" },
  { icon: Mountain, label: "Cabins", type: "cabin" },
  { icon: Trees, label: "Townhouses", type: "townhouse" },
];

function AnimatedCounter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1600;
        const steps = 40;
        const increment = to / steps;
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + increment, to);
          setCount(Number(current.toFixed(1)));
          if (current >= to) clearInterval(timer);
        }, duration / steps);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"sale" | "rent" | "sell">("sale");
  const { recentlyViewed } = useRecentlyViewed();
  const recentProps = recentlyViewed.map((id) => properties.find((p) => p.id === id)).filter(Boolean) as typeof properties;
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [, navigate] = useLocation();

  const featured = properties.filter((p) => p.featured);
  const filteredSuggestions = CITY_SUGGESTIONS.filter((c) =>
    c.toLowerCase().startsWith(searchQuery.toLowerCase()) && searchQuery.length > 0
  );

  function handleSearch() {
    if (activeTab === "sell") { navigate("/sell"); return; }
    const params = new URLSearchParams();
    params.set("type", activeTab);
    if (searchQuery) params.set("q", searchQuery);
    navigate(`/properties?${params.toString()}`);
  }

  return (
    <div className="w-full overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={heroImg} alt="" aria-hidden="true" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/80" />
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-28 pb-20 text-center">
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-sm font-semibold px-4 py-2 rounded-full mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Over 2,400 properties available now
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-white leading-[1.0] mb-6"
          >
            Find Your<br />
            <span className="text-blue-300">Perfect Home</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Browse thousands of properties for sale and rent. Contact owners directly. No middleman, no hidden fees.
          </motion.p>

          {/* Search Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-3xl mx-auto"
          >
            {/* Tabs */}
            <div className="flex border-b border-border">
              {SEARCH_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-all ${
                    activeTab === tab.id
                      ? "bg-primary text-white"
                      : "text-foreground/60 hover:bg-muted hover:text-foreground"
                  }`}
                  data-testid={`hero-tab-${tab.id}`}
                  aria-pressed={activeTab === tab.id}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search input row */}
            <div className="flex gap-3 p-4 relative">
              <div className="flex-1 relative">
                <div className="flex items-center gap-3 border-2 border-border focus-within:border-primary rounded-xl px-4 py-3 transition-colors bg-background/50">
                  <MapPin size={18} className="text-primary flex-shrink-0" aria-hidden="true" />
                  <input
                    type="search"
                    placeholder={activeTab === "sell" ? "Your property address..." : "Search by city, area, or address..."}
                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    data-testid="hero-search-input"
                    aria-label="Search location"
                    aria-autocomplete="list"
                  />
                </div>

                {/* Autocomplete suggestions */}
                {showSuggestions && filteredSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-lg z-20 overflow-hidden">
                    {filteredSuggestions.map((city) => (
                      <button
                        key={city}
                        onMouseDown={() => { setSearchQuery(city); setShowSuggestions(false); }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors text-left"
                      >
                        <MapPin size={14} className="text-primary" />
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Button
                onClick={handleSearch}
                className="rounded-xl bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12 flex items-center gap-2 flex-shrink-0 shadow-sm"
                data-testid="hero-search-btn"
                aria-label="Search properties"
              >
                <Search size={18} />
                <span className="hidden sm:inline">Search</span>
              </Button>
            </div>

            {/* Quick property type links */}
            <div className="px-4 pb-4 flex flex-wrap gap-2">
              <span className="text-xs text-muted-foreground font-medium pt-1">Browse by type:</span>
              {PROPERTY_TYPES.map((pt) => (
                <Link
                  key={pt.type}
                  href={`/properties?propertyType=${pt.type}`}
                  className="flex items-center gap-1.5 text-xs text-foreground/70 hover:text-primary border border-border hover:border-primary/40 px-3 py-1.5 rounded-full bg-muted hover:bg-primary/5 transition-all"
                >
                  <pt.icon size={12} />
                  {pt.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-primary py-12" aria-label="PropVault by the numbers">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                  <AnimatedCounter to={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED LISTINGS ── */}
      <section className="py-20 px-6 bg-background" aria-labelledby="featured-heading">
        <div className="container mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
            <div>
              <p className="text-primary font-semibold uppercase tracking-wider text-xs mb-2">Handpicked for You</p>
              <h2 id="featured-heading" className="text-3xl md:text-4xl font-extrabold text-foreground">
                Featured Properties
              </h2>
            </div>
            <Link href="/properties">
              <Button variant="outline" className="mt-4 sm:mt-0 rounded-full border-primary/30 text-primary hover:bg-primary/5 font-semibold flex items-center gap-2">
                See All Listings <ArrowRight size={16} />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BROWSE BY TYPE ── */}
      <section className="py-20 px-6 bg-muted/40 border-y border-border" aria-labelledby="browse-type-heading">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold uppercase tracking-wider text-xs mb-2">What Are You Looking For?</p>
            <h2 id="browse-type-heading" className="text-3xl md:text-4xl font-extrabold text-foreground">
              Browse by Property Type
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PROPERTY_TYPES.map((pt, i) => (
              <motion.div
                key={pt.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Link href={`/properties?propertyType=${pt.type}`}>
                  <div className="flex flex-col items-center gap-3 p-6 bg-card border border-border rounded-2xl hover:border-primary/40 hover:bg-primary/5 hover:-translate-y-1 transition-all duration-200 cursor-pointer group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <pt.icon size={22} className="text-primary" />
                    </div>
                    <span className="text-sm font-semibold text-foreground">{pt.label}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 px-6 bg-background" aria-labelledby="how-it-works-heading">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold uppercase tracking-wider text-xs mb-2">Simple 4-Step Process</p>
            <h2 id="how-it-works-heading" className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Finding your next property is easy. Here's what happens when you use PropVault.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-card border border-border rounded-2xl p-7 hover:border-primary/40 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <step.icon size={22} className="text-primary" />
                  </div>
                  <span className="text-4xl font-black text-muted/70 leading-none">{step.step}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 z-10 w-6 h-6 rounded-full bg-primary/10 border border-primary/20 items-center justify-center">
                    <ChevronRight size={14} className="text-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 px-6 bg-muted/40 border-y border-border" aria-labelledby="testimonials-heading">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold uppercase tracking-wider text-xs mb-2">Real Stories</p>
            <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-extrabold text-foreground">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-card border border-border rounded-2xl p-7"
              >
                <div className="flex gap-0.5 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover border-2 border-primary/20" />
                  <div>
                    <p className="font-bold text-foreground text-sm">{t.name}</p>
                    <p className="text-muted-foreground text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RECENTLY VIEWED ── */}
      {recentProps.length > 0 && (
        <section className="py-16 px-6 bg-background" aria-labelledby="recently-heading">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-primary font-semibold uppercase tracking-wider text-xs mb-1 flex items-center gap-1.5">
                  <History size={12} /> Your Activity
                </p>
                <h2 id="recently-heading" className="text-2xl md:text-3xl font-extrabold text-foreground">
                  Recently Viewed
                </h2>
              </div>
              <Link href="/properties">
                <button className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
                  Browse all <ChevronRight size={14} />
                </button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProps.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <PropertyCard property={p} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA BAND ── */}
      <section className="py-20 px-6 bg-primary" aria-labelledby="cta-heading">
        <div className="container mx-auto text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 id="cta-heading" className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              Ready to Find Your Next Home?
            </h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Join over 1,800 happy clients who have found their perfect property through PropVault.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties">
                <Button className="rounded-full bg-white text-primary hover:bg-white/90 font-bold px-10 h-13 text-base shadow-lg">
                  Browse All Properties
                </Button>
              </Link>
              <Link href="/list-property">
                <Button variant="outline" className="rounded-full border-white/40 text-white hover:bg-white/10 font-bold px-10 h-13 text-base">
                  List My Property
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
