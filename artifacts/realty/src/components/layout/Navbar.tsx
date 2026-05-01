import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, TrendingUp, Key, Info, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Buy a Home", href: "/properties?type=sale", icon: Home, short: "Buy" },
  { name: "Rent", href: "/properties?type=rent", icon: Key, short: "Rent" },
  { name: "All Listings", href: "/properties", icon: TrendingUp, short: "Properties" },
  { name: "About Us", href: "/about", icon: Info, short: "About" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href.split("?")[0]);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border py-3"
          : "bg-white/80 backdrop-blur-sm py-4"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Home size={16} className="text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-foreground">
            Prop<span className="text-primary">Vault</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                isActive(link.href)
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              }`}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              <link.icon size={15} />
              <span>{link.short}</span>
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block flex-shrink-0">
          <Link href="/sell">
            <Button
              className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-6 h-10 flex items-center gap-2 shadow-sm"
              data-testid="nav-list-property"
            >
              <Plus size={16} />
              List Your Property
            </Button>
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-muted text-foreground hover:bg-secondary transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white border-t border-border"
          >
            <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-base transition-colors ${
                    isActive(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <link.icon size={18} />
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-border mt-2">
                <Link href="/sell" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full rounded-xl bg-primary text-white font-semibold h-12 flex items-center gap-2 justify-center">
                    <Plus size={18} />
                    List Your Property
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
