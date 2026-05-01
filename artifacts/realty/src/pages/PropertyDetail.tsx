import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Bed, Bath, Square, MapPin, ArrowLeft, X, Phone, Mail, Calendar, DollarSign, Heart, Share2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/PropertyCard";

type ModalType = "contact" | "schedule" | "offer" | null;

const amenities = [
  "Gourmet Kitchen", "Smart Home System", "Private Pool", "Home Theater",
  "Wine Cellar", "Gym/Fitness Room", "Outdoor Entertaining", "3-Car Garage",
  "Solar Panels", "Security System",
];

function ContactModal({ type, propertyTitle, onClose }: { type: ModalType; propertyTitle: string; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const titles: Record<Exclude<ModalType, null>, string> = {
    contact: "Contact Owner",
    schedule: "Schedule a Viewing",
    offer: "Make an Offer",
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (!type) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative bg-card border border-white/10 rounded-3xl p-8 w-full max-w-lg z-10"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <CheckCircle size={64} className="text-primary mx-auto mb-6" />
            </motion.div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Request Sent</h3>
            <p className="text-muted-foreground mb-6">
              We'll connect you with the owner of <span className="text-foreground font-medium">{propertyTitle}</span> shortly.
            </p>
            <Button onClick={onClose} className="rounded-full bg-primary text-white px-8">
              Close
            </Button>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-foreground mb-2">{titles[type]}</h3>
            <p className="text-muted-foreground text-sm mb-8">{propertyTitle}</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Full Name</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                    data-testid="modal-name"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                  data-testid="modal-email"
                />
              </div>

              {type === "offer" && (
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Your Offer ($)</label>
                  <input
                    type="number"
                    placeholder="Enter your offer amount"
                    className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                  />
                </div>
              )}

              {type === "schedule" && (
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Preferred Date</label>
                  <input
                    type="date"
                    className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground outline-none transition-colors text-sm"
                  />
                </div>
              )}

              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  placeholder="Tell us more about your interest..."
                  className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm resize-none"
                  data-testid="modal-message"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12 text-base"
                data-testid="modal-submit"
              >
                {type === "contact" ? "Send Message" : type === "schedule" ? "Book Viewing" : "Submit Offer"}
              </Button>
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
  const [isWishlisted, setIsWishlisted] = useState(false);

  const property = properties.find((p) => p.id === params.id);

  if (!property) {
    return (
      <div className="pt-32 text-center min-h-screen">
        <h2 className="text-3xl font-bold text-foreground mb-4">Property Not Found</h2>
        <Link href="/properties">
          <Button className="rounded-full bg-primary text-white">Back to Listings</Button>
        </Link>
      </div>
    );
  }

  const similar = properties.filter((p) => p.id !== property.id && p.propertyType === property.propertyType).slice(0, 3);

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        {/* Back button */}
        <div className="absolute top-6 left-6 z-10">
          <Link href="/properties">
            <button className="flex items-center gap-2 bg-background/80 backdrop-blur-md border border-white/10 rounded-full px-4 py-2.5 text-sm font-medium text-foreground hover:border-primary/50 transition-all">
              <ArrowLeft size={16} />
              Back to Listings
            </button>
          </Link>
        </div>

        {/* Badges */}
        <div className="absolute top-6 right-6 z-10 flex gap-2">
          <span className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-background/80 backdrop-blur-md text-foreground rounded-full border border-white/10">
            For {property.type === "sale" ? "Sale" : "Rent"}
          </span>
          <span className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-primary text-white rounded-full">
            {property.propertyType}
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-3">{property.title}</h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin size={16} className="text-primary" />
                    <span>{property.city}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                      isWishlisted ? "bg-red-500/20 border-red-500/50 text-red-400" : "border-white/10 text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid="wishlist-button"
                  >
                    <Heart size={16} className={isWishlisted ? "fill-current" : ""} />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                    <Share2 size={16} />
                  </button>
                </div>
              </div>

              <p className="text-4xl font-black text-primary mb-8">
                ${property.price.toLocaleString()}
                {property.type === "rent" && <span className="text-lg font-normal text-muted-foreground"> /month</span>}
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 mb-10">
                {[
                  { icon: Bed, label: "Bedrooms", value: property.beds },
                  { icon: Bath, label: "Bathrooms", value: property.baths },
                  { icon: Square, label: "Square Ft", value: `${property.sqft.toLocaleString()} sqft` },
                ].map((s) => (
                  <div key={s.label} className="bg-card border border-white/5 rounded-2xl p-5 text-center">
                    <s.icon size={24} className="text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold text-foreground">{s.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-foreground mb-4">About This Property</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">{property.description}</p>
              </div>

              {/* Amenities */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-foreground mb-6">Features & Amenities</h2>
                <div className="grid grid-cols-2 gap-3">
                  {amenities.map((a) => (
                    <div key={a} className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      {a}
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-foreground mb-4">Location</h2>
                <div className="h-56 bg-card border border-white/10 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={40} className="text-primary mx-auto mb-3" />
                    <p className="text-foreground font-semibold">{property.city}</p>
                    <p className="text-muted-foreground text-sm">Interactive map available at viewing</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar Actions */}
          <div className="lg:col-span-1">
            <motion.div
              className="sticky top-28 bg-card border border-white/5 rounded-3xl p-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-muted-foreground text-sm mb-2">Listed Price</p>
              <p className="text-4xl font-black text-foreground mb-8">
                ${property.price.toLocaleString()}
                {property.type === "rent" && <span className="text-base font-normal text-muted-foreground"> /mo</span>}
              </p>

              <div className="space-y-3 mb-8">
                <Button
                  onClick={() => setActiveModal("contact")}
                  className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12 flex items-center gap-2 justify-center"
                  data-testid="contact-owner-btn"
                >
                  <Phone size={16} />
                  Contact Owner
                </Button>
                <Button
                  onClick={() => setActiveModal("schedule")}
                  variant="outline"
                  className="w-full rounded-full border-white/20 text-foreground hover:bg-white/5 font-bold h-12 flex items-center gap-2 justify-center"
                  data-testid="schedule-viewing-btn"
                >
                  <Calendar size={16} />
                  Schedule Viewing
                </Button>
                {property.type === "sale" && (
                  <Button
                    onClick={() => setActiveModal("offer")}
                    variant="outline"
                    className="w-full rounded-full border-primary/40 text-primary hover:bg-primary/10 font-bold h-12 flex items-center gap-2 justify-center"
                    data-testid="make-offer-btn"
                  >
                    <DollarSign size={16} />
                    Make an Offer
                  </Button>
                )}
              </div>

              <div className="border-t border-white/5 pt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-primary" />
                  <span className="text-muted-foreground">info@propvault.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-primary" />
                  <span className="text-muted-foreground">+1 (800) PROPVAULT</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <div className="mt-16 pt-16 border-t border-white/5">
            <h2 className="text-3xl font-extrabold text-foreground mb-8">Similar Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similar.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeModal && (
          <ContactModal
            type={activeModal}
            propertyTitle={property.title}
            onClose={() => setActiveModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
