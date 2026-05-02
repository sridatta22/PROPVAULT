import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Bed, Bath, Square, MapPin, ArrowLeft, X, Phone, Mail, Calendar, DollarSign, Heart, Share2, CheckCircle, Tag, Key, Star, ShieldCheck, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/PropertyCard";
import { MortgageCalculator } from "@/components/MortgageCalculator";
import { PriceAlertModal } from "@/components/PriceAlertModal";
import { usePriceAlerts } from "@/context/PriceAlertContext";
import { useAuth } from "@/context/AuthContext";
import { NeighborhoodInsights } from "@/components/NeighborhoodInsights";
import { VirtualTourModal, VirtualTourButton } from "@/components/VirtualTour";
import { useRecentlyViewed } from "@/context/RecentlyViewedContext";

type ModalType = "contact" | "schedule" | "offer" | null;

const AMENITIES = [
  { icon: "🍳", label: "Gourmet Kitchen" },
  { icon: "🏠", label: "Smart Home System" },
  { icon: "🏊", label: "Private Pool" },
  { icon: "🎬", label: "Home Theater" },
  { icon: "🍷", label: "Wine Cellar" },
  { icon: "🏋️", label: "Gym & Fitness Room" },
  { icon: "🌿", label: "Outdoor Entertaining" },
  { icon: "🚗", label: "3-Car Garage" },
  { icon: "☀️", label: "Solar Panels" },
  { icon: "🔒", label: "Security System" },
];

function ContactModal({ type, propertyTitle, onClose }: { type: ModalType; propertyTitle: string; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const config: Record<Exclude<ModalType, null>, { title: string; cta: string; icon: React.ElementType }> = {
    contact: { title: "Contact the Owner", cta: "Send Message", icon: Mail },
    schedule: { title: "Book a Viewing", cta: "Confirm Booking", icon: Calendar },
    offer: { title: "Make an Offer", cta: "Submit My Offer", icon: DollarSign },
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (!type) return null;

  const { title, cta, icon: Icon } = config[type];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative bg-card border border-border rounded-3xl p-8 w-full max-w-lg z-10 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-20 h-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-600" />
              </div>
            </motion.div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Request Sent!</h3>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              We'll connect you with the owner of <strong className="text-foreground">{propertyTitle}</strong> within 24 hours.
            </p>
            <Button onClick={onClose} className="rounded-full bg-primary text-white px-10 h-11">
              Done
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-primary" />
              </div>
              <div>
                <h3 id="modal-title" className="text-xl font-bold text-foreground">{title}</h3>
                <p className="text-muted-foreground text-xs line-clamp-1">{propertyTitle}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="modal-name"
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Smith"
                    className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                    data-testid="modal-name"
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                    Phone
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <input
                  id="modal-email"
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@example.com"
                  className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                  data-testid="modal-email"
                />
              </div>

              {type === "offer" && (
                <div>
                  <label htmlFor="modal-offer" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                    Your Offer Amount ($)
                  </label>
                  <input
                    id="modal-offer"
                    type="number"
                    placeholder="Enter your offer amount in USD"
                    className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Your offer will be reviewed by the owner</p>
                </div>
              )}

              {type === "schedule" && (
                <div>
                  <label htmlFor="modal-date" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                    Your Preferred Viewing Date
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground outline-none transition-colors text-sm"
                  />
                </div>
              )}

              <div>
                <label htmlFor="modal-message" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                  Message
                </label>
                <textarea
                  id="modal-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  placeholder="Tell us about yourself and your interest in this property..."
                  className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm resize-none"
                  data-testid="modal-message"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-bold h-12 text-base"
                data-testid="modal-submit"
              >
                {cta}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                <ShieldCheck size={12} className="inline mr-1" />
                Your details are private and secure
              </p>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function PropertyDetail() {
  const params = useParams<{ id: string }>();
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [alertOpen, setAlertOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const { user, toggleSavedProperty, isPropertySaved } = useAuth();
  const { getAlertForProperty } = usePriceAlerts();
  const { addViewed } = useRecentlyViewed();

  const property = properties.find((p) => p.id === params.id);

  useState(() => { if (property) addViewed(property.id); });

  if (!property) {
    return (
      <div className="pt-32 text-center min-h-screen bg-background px-6">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <MapPin size={32} className="text-muted-foreground" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-3">Property Not Found</h2>
        <p className="text-muted-foreground mb-6">This listing may have been removed or is no longer available.</p>
        <Link href="/properties">
          <Button className="rounded-full bg-primary text-white px-8">Browse All Listings</Button>
        </Link>
      </div>
    );
  }

  const similar = properties.filter((p) => p.id !== property.id && p.propertyType === property.propertyType).slice(0, 3);

  return (
    <div className="pt-20 min-h-screen bg-background">

      {/* Hero Image */}
      <div className="relative h-[55vh] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />

        {/* Back button */}
        <div className="absolute top-6 left-6 z-10">
          <Link href="/properties">
            <button className="flex items-center gap-2 bg-white/90 backdrop-blur-md border border-border rounded-full px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-white shadow-sm transition-all">
              <ArrowLeft size={16} />
              Back to Listings
            </button>
          </Link>
        </div>

        {/* Badges */}
        <div className="absolute top-6 right-6 z-10 flex gap-2">
          <span className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-full shadow-sm ${
            property.type === "sale" ? "bg-blue-600 text-white" : "bg-amber-500 text-white"
          }`}>
            {property.type === "sale" ? <Tag size={12} /> : <Key size={12} />}
            For {property.type === "sale" ? "Sale" : "Rent"}
          </span>
          <span className="px-4 py-2 text-xs font-bold rounded-full bg-white/90 text-foreground border border-border shadow-sm capitalize">
            {property.propertyType}
          </span>
        </div>

        {/* Virtual Tour button — bottom-left of hero */}
        <div className="absolute bottom-6 left-6 z-10">
          <VirtualTourButton onClick={() => setTourOpen(true)} />
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
          <a href="/" className="hover:text-primary transition-colors">Home</a>
          <span>/</span>
          <a href="/properties" className="hover:text-primary transition-colors">Properties</a>
          <span>/</span>
          <span className="text-foreground font-medium line-clamp-1">{property.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

              {/* Title row */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0 pr-4">
                  <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">{property.title}</h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin size={15} className="text-primary flex-shrink-0" />
                    <span>{property.city}</span>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => { if (user) toggleSavedProperty(property.id); }}
                    title={!user ? "Sign in to save properties" : undefined}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                      isPropertySaved(property.id) ? "bg-red-50 border-red-300 text-red-500" : "border-border text-muted-foreground hover:border-red-300 hover:text-red-400"
                    }`}
                    aria-label={isPropertySaved(property.id) ? "Remove from saved" : "Save this property"}
                    aria-pressed={isPropertySaved(property.id)}
                    data-testid="wishlist-button"
                  >
                    <Heart size={16} className={isPropertySaved(property.id) ? "fill-current" : ""} />
                  </button>
                  <button
                    className="w-10 h-10 rounded-full border-2 border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                    aria-label="Share this property"
                    onClick={() => navigator.share?.({ title: property.title, url: window.location.href })}
                  >
                    <Share2 size={16} />
                  </button>
                </div>
              </div>

              {/* Price */}
              <p className="text-3xl font-extrabold text-primary mb-8">
                ${property.price.toLocaleString()}
                {property.type === "rent" && <span className="text-base font-normal text-muted-foreground"> / month</span>}
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 mb-10">
                {[
                  { icon: Bed, label: "Bedrooms", value: property.beds },
                  { icon: Bath, label: "Bathrooms", value: property.baths },
                  { icon: Square, label: "Area", value: `${property.sqft.toLocaleString()} sq ft` },
                ].map((s) => (
                  <div key={s.label} className="bg-card border border-border rounded-2xl p-5 text-center">
                    <s.icon size={22} className="text-primary mx-auto mb-2" aria-hidden="true" />
                    <p className="text-2xl font-bold text-foreground">{s.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <section className="mb-10" aria-labelledby="desc-heading">
                <h2 id="desc-heading" className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Star size={18} className="text-primary" />
                  About This Property
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base">{property.description}</p>
              </section>

              {/* Amenities */}
              <section className="mb-10" aria-labelledby="amenities-heading">
                <h2 id="amenities-heading" className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
                  <ShieldCheck size={18} className="text-primary" />
                  Features & Amenities
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {AMENITIES.map((a) => (
                    <div key={a.label} className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 text-sm text-foreground">
                      <span aria-hidden="true">{a.icon}</span>
                      {a.label}
                    </div>
                  ))}
                </div>
              </section>

              {/* Location placeholder */}
              <section className="mb-10" aria-labelledby="location-heading">
                <h2 id="location-heading" className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-primary" />
                  Location
                </h2>
                <div className="h-52 bg-muted border border-border rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={36} className="text-primary mx-auto mb-3" aria-hidden="true" />
                    <p className="text-foreground font-semibold">{property.city}</p>
                    <p className="text-muted-foreground text-sm mt-1">Full address is shared when you book a viewing</p>
                  </div>
                </div>
              </section>

              {/* Neighborhood Insights */}
              <NeighborhoodInsights city={property.city} />

              {/* Mortgage / Affordability Calculator */}
              <MortgageCalculator
                propertyPrice={property.price}
                listingType={property.type}
              />

            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              className="sticky top-28 bg-card border border-border rounded-3xl p-7 shadow-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              <p className="text-muted-foreground text-sm mb-1">Listed Price</p>
              <p className="text-3xl font-extrabold text-foreground mb-1">
                ${property.price.toLocaleString()}
              </p>
              {property.type === "rent" && (
                <p className="text-sm text-muted-foreground mb-6">per month</p>
              )}

              <div className="space-y-3 mb-7 mt-6">
                <Button
                  onClick={() => setActiveModal("contact")}
                  className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-bold h-12 flex items-center gap-2 justify-center shadow-sm"
                  data-testid="contact-owner-btn"
                >
                  <Phone size={16} />
                  Contact the Owner
                </Button>
                <Button
                  onClick={() => setActiveModal("schedule")}
                  variant="outline"
                  className="w-full rounded-xl border-2 border-border text-foreground hover:bg-muted font-bold h-12 flex items-center gap-2 justify-center"
                  data-testid="schedule-viewing-btn"
                >
                  <Calendar size={16} />
                  Schedule a Viewing
                </Button>
                {property.type === "sale" && (
                  <Button
                    onClick={() => setActiveModal("offer")}
                    variant="outline"
                    className="w-full rounded-xl border-2 border-primary/30 text-primary hover:bg-primary/5 font-bold h-12 flex items-center gap-2 justify-center"
                    data-testid="make-offer-btn"
                  >
                    <DollarSign size={16} />
                    Make an Offer
                  </Button>
                )}
                <Button
                  onClick={() => setAlertOpen(true)}
                  variant="outline"
                  className={`w-full rounded-xl border-2 font-bold h-12 flex items-center gap-2 justify-center transition-all ${
                    getAlertForProperty(property.id)
                      ? "border-amber-400 text-amber-600 bg-amber-50 hover:bg-amber-100"
                      : "border-border text-foreground hover:bg-muted"
                  }`}
                  data-testid="set-price-alert-btn"
                >
                  <Bell size={16} className={getAlertForProperty(property.id) ? "fill-amber-500 text-amber-500" : ""} />
                  {getAlertForProperty(property.id) ? "Alert Active" : "Set Price Alert"}
                </Button>
              </div>

              <div className="border-t border-border pt-5 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={15} className="text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">info@propvault.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={15} className="text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">+1 (800) PROPVAULT</span>
                </div>
                <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground bg-muted rounded-xl p-3">
                  <ShieldCheck size={14} className="text-green-600 flex-shrink-0" />
                  All enquiries are secure and private
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-extrabold text-foreground mb-8">Similar Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similar.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Contact / Schedule / Offer Modal */}
      <AnimatePresence>
        {activeModal && (
          <ContactModal
            type={activeModal}
            propertyTitle={property.title}
            onClose={() => setActiveModal(null)}
          />
        )}
      </AnimatePresence>

      {/* Price Alert Modal */}
      <AnimatePresence>
        {alertOpen && (
          <PriceAlertModal
            propertyId={property.id}
            propertyTitle={property.title}
            propertyImage={property.image}
            currentPrice={property.price}
            listingType={property.type}
            onClose={() => setAlertOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Virtual Tour Modal */}
      <AnimatePresence>
        {tourOpen && (
          <VirtualTourModal
            propertyType={property.propertyType}
            propertyTitle={property.title}
            heroImage={property.image}
            onClose={() => setTourOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
