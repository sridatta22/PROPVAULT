import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, MapPin, TrendingUp, Shield, Star, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { heroImg, avatar1Img, avatar2Img, avatar3Img } from "@/assets/images";

const tabs = ["Buy", "Rent", "Sell"];

const stats = [
  { value: "2,400+", label: "Properties Listed" },
  { value: "1,800+", label: "Happy Clients" },
  { value: "48", label: "Cities Covered" },
  { value: "$4.2B", label: "In Sales" },
];

const steps = [
  { icon: Search, title: "Search & Discover", desc: "Browse thousands of premium properties filtered to your exact needs." },
  { icon: MapPin, title: "Explore Locations", desc: "Virtual tours and neighborhood insights before you visit in person." },
  { icon: TrendingUp, title: "Make an Offer", desc: "Connect directly with owners and make offers with confidence." },
  { icon: Shield, title: "Close with Confidence", desc: "Our experts guide every step from offer to keys in hand." },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Homebuyer, Malibu",
    text: "PropVault made finding our dream home effortless. The listings are exceptional and the team was with us every step of the way.",
    avatar: avatar1Img,
    rating: 5,
  },
  {
    name: "James Okonkwo",
    role: "Property Seller, NYC",
    text: "Listed my penthouse on a Tuesday, had three serious offers by Friday. The platform's reach is truly extraordinary.",
    avatar: avatar2Img,
    rating: 5,
  },
  {
    name: "Elena Vasquez",
    role: "Renter, Chicago",
    text: "I found my apartment in one afternoon. The filtering tools are precise and the contact process was seamless.",
    avatar: avatar3Img,
    rating: 5,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Home() {
  const [activeTab, setActiveTab] = useState("Buy");
  const [searchQuery, setSearchQuery] = useState("");
  const [, navigate] = useLocation();

  const featuredProperties = properties.filter((p) => p.featured);

  function handleSearch() {
    const typeParam = activeTab === "Buy" ? "sale" : activeTab === "Rent" ? "rent" : "";
    const query = new URLSearchParams();
    if (typeParam) query.set("type", typeParam);
    if (searchQuery) query.set("q", searchQuery);
    navigate(`/properties?${query.toString()}`);
  }

  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Luxury property" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-32 pb-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.p
              variants={itemVariants}
              className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-6"
            >
              Premium Real Estate
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl font-extrabold text-foreground leading-[0.95] mb-8"
            >
              Find Your<br />
              <span className="text-primary">Place</span> in<br />
              the World
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              Extraordinary properties for extraordinary people. Buy, rent, or sell
              with the world's most sophisticated real estate platform.
            </motion.p>

            {/* Search Widget */}
            <motion.div
              variants={itemVariants}
              className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 max-w-3xl mx-auto"
            >
              <div className="flex gap-1 mb-3 p-1">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      activeTab === tab
                        ? "bg-primary text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid={`tab-${tab.toLowerCase()}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 p-2">
                <div className="flex-1 flex items-center gap-3 bg-background/60 rounded-xl px-4 py-3">
                  <MapPin size={18} className="text-primary flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="City, neighborhood, or address..."
                    className="bg-transparent flex-1 text-foreground placeholder:text-muted-foreground outline-none text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    data-testid="search-input"
                  />
                </div>
                <Button
                  onClick={handleSearch}
                  className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12 flex items-center gap-2"
                  data-testid="search-button"
                >
                  <Search size={18} />
                  Search
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="py-16 border-y border-white/5 bg-card/30">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={itemVariants} className="text-center">
                <p className="text-4xl md:text-5xl font-extrabold text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Curated Selection</p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground">Featured Properties</h2>
            </div>
            <Link href="/properties">
              <Button variant="ghost" className="text-primary hover:text-primary/80 font-semibold mt-4 md:mt-0 flex items-center gap-2">
                View all listings <ArrowRight size={16} />
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 bg-card/20">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Simple Process</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground">How It Works</h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                variants={itemVariants}
                className="relative group"
              >
                <div className="bg-card border border-white/5 group-hover:border-primary/30 rounded-2xl p-8 transition-all duration-300 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                    <step.icon size={24} className="text-primary" />
                  </div>
                  <div className="text-5xl font-black text-white/5 mb-2 -mt-2">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 text-primary/40 z-10">
                    <ChevronRight size={20} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Client Stories</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground">What Our Clients Say</h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={itemVariants}
                className="bg-card border border-white/5 hover:border-primary/30 rounded-2xl p-8 transition-all duration-300"
              >
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-8 text-lg italic">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/30" />
                  <div>
                    <p className="font-bold text-foreground">{t.name}</p>
                    <p className="text-muted-foreground text-sm">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="py-24 px-6 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6">
              Ready to Find Your<br />
              <span className="text-primary">Perfect Property?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Join thousands of clients who have found their dream home through PropVault.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties">
                <Button className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold px-10 h-14 text-lg">
                  Browse Properties
                </Button>
              </Link>
              <Link href="/sell">
                <Button variant="outline" className="rounded-full border-white/20 text-foreground hover:bg-white/5 font-bold px-10 h-14 text-lg">
                  List Your Property
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
