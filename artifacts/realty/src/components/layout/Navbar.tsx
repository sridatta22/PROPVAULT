import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, TrendingUp, Key, Info, Plus, LogOut, Heart, ChevronDown, User, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth, getInitials } from "@/context/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import { usePriceAlerts } from "@/context/PriceAlertContext";

const navLinks = [
  { name: "Buy a Home", href: "/properties?type=sale", icon: Home, short: "Buy" },
  { name: "Rent", href: "/properties?type=rent", icon: Key, short: "Rent" },
  { name: "All Listings", href: "/properties", icon: TrendingUp, short: "Properties" },
  { name: "About Us", href: "/about", icon: Info, short: "About" },
];

function UserMenu({ onSignOut }: { onSignOut: () => void }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  if (!user) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-full border-2 border-border hover:border-primary/40 transition-all bg-card"
        aria-label="User account menu"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-extrabold flex-shrink-0">
          {getInitials(user.name)}
        </div>
        <span className="text-sm font-semibold text-foreground hidden sm:block max-w-[100px] truncate">
          {user.name.split(" ")[0]}
        </span>
        <ChevronDown size={14} className={`text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            className="absolute right-0 top-full mt-2 w-56 bg-card border border-border rounded-2xl shadow-xl z-50 overflow-hidden"
            role="menu"
          >
            <div className="px-4 py-3 border-b border-border">
              <p className="text-sm font-bold text-foreground truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>

            <div className="py-1">
              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                role="menuitem"
              >
                <User size={15} className="text-primary" />
                My Dashboard
              </Link>
              <Link
                href="/saved"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                role="menuitem"
              >
                <Heart size={15} className="text-primary" />
                Saved Properties
                {user.savedProperties.length > 0 && (
                  <span className="ml-auto text-xs bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full">
                    {user.savedProperties.length}
                  </span>
                )}
              </Link>
              <Link
                href="/sell"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                role="menuitem"
              >
                <Plus size={15} className="text-primary" />
                List a Property
              </Link>
            </div>

            <div className="border-t border-border py-1">
              <button
                onClick={() => { onSignOut(); setOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/5 transition-colors"
                role="menuitem"
                data-testid="sign-out-btn"
              >
                <LogOut size={15} />
                Sign Out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModal, setAuthModal] = useState<null | "signin" | "signup">(null);
  const [location] = useLocation();
  const { user, signOut } = useAuth();
  const { alerts, notifications } = usePriceAlerts();
  const unreadCount = notifications.length;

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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border py-3"
            : "bg-white/80 backdrop-blur-sm py-4"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between gap-4">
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

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            {user ? (
              <>
                {/* Bell with unread count */}
                <Link href="/saved">
                  <div className="relative">
                    <button
                      className="w-9 h-9 rounded-full border-2 border-border bg-card hover:border-amber-400 hover:bg-amber-50 flex items-center justify-center transition-all"
                      aria-label={`Price alerts${unreadCount > 0 ? `, ${unreadCount} new` : ""}`}
                    >
                      <Bell size={16} className={unreadCount > 0 ? "text-amber-500 fill-amber-500" : "text-muted-foreground"} />
                    </button>
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] font-extrabold text-white flex items-center justify-center border border-white">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </span>
                    )}
                    {alerts.length > 0 && unreadCount === 0 && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border border-white" />
                    )}
                  </div>
                </Link>
                <Link href="/sell">
                  <Button variant="outline" className="rounded-full border-border text-foreground hover:bg-muted font-semibold px-5 h-9 text-sm flex items-center gap-1.5">
                    <Plus size={14} />
                    List Property
                  </Button>
                </Link>
                <UserMenu onSignOut={signOut} />
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={() => setAuthModal("signin")}
                  className="rounded-full border-border text-foreground hover:bg-muted font-semibold px-5 h-9 text-sm flex items-center gap-1.5"
                  data-testid="nav-signin-btn"
                >
                  <User size={14} />
                  Sign In
                </Button>
                <Link href="/sell">
                  <Button
                    className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-6 h-9 text-sm flex items-center gap-1.5 shadow-sm"
                    data-testid="nav-list-property"
                  >
                    <Plus size={14} />
                    List Property
                  </Button>
                </Link>
              </>
            )}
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

        {/* Mobile Nav */}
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
                      isActive(link.href) ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <link.icon size={18} />
                    {link.name}
                  </Link>
                ))}
                <div className="pt-3 border-t border-border mt-2 space-y-2">
                  {user ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-extrabold">
                          {getInitials(user.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground text-sm">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => { signOut(); setMobileMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/5 font-medium"
                      >
                        <LogOut size={18} />
                        Sign Out
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <button
                        onClick={() => { setAuthModal("signin"); setMobileMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-foreground hover:bg-muted font-medium border border-border"
                      >
                        <User size={18} />
                        Sign In
                      </button>
                      <Link href="/sell" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="w-full rounded-xl bg-primary text-white font-semibold h-12 flex items-center gap-2 justify-center">
                          <Plus size={18} />
                          List My Property
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Auth Modal */}
      <AnimatePresence>
        {authModal && (
          <AuthModal initialTab={authModal} onClose={() => setAuthModal(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
